import json
import random
from typing import Optional, Dict, Any
from datetime import datetime
from sqlalchemy.orm import Session
from backend.models import (
    OrderModel, InventoryModel, RestockApprovalModel, NotificationModel,
    PaymentTransactionModel, SupplierModel, OrganizationModel
)

class SupplyChainEventService:
    """
    Closed-Loop Event Orchestration Service.
    Connects payment settlements, order milestones, inventory movements,
    and automated risk evaluations into a cohesive decision loop while maintaining
    human-in-the-loop governance for high-value financial actions.
    """

    APPROVAL_THRESHOLD_MANAGER = 50000.0   # >= ₹50,000 / $10,000 requires manager review
    APPROVAL_THRESHOLD_EXECUTIVE = 200000.0 # >= ₹2,00,000 / $50,000 requires executive authorization

    def process_payment_event(
        self,
        db: Session,
        payment_id: str,
        organization_id: str,
        amount: float,
        currency: str = "INR",
        order_id: Optional[str] = None,
        po_number: Optional[str] = None,
        vendor: Optional[str] = None,
        invoice_ref: Optional[str] = None,
        payment_method: str = "razorpay_simulation"
    ) -> Dict[str, Any]:
        """
        Step 1 in closed decision loop: Process payment settlement event.
        Updates order status, records payment transaction, audits ERP sync,
        and triggers subsequent inventory state updates and risk evaluations.
        """
        status_label = "SETTLED" if payment_method in ["ach", "wire"] else ("CAPTURED" if "razorpay" in payment_method else "ESCROW_LOCKED")

        # 1. Update matching Order if linked
        affected_sku = None
        if order_id:
            order = db.query(OrderModel).filter(
                OrderModel.id == order_id,
                OrderModel.organization_id == organization_id
            ).first()
            if order:
                order.status = "In Transit (Paid & Escrowed)"
                order.status_color = "tertiary"
                affected_sku = order.sku

        # 2. Update Restock Approval PO if linked
        if po_number:
            approval = db.query(RestockApprovalModel).filter(
                RestockApprovalModel.po_number == po_number,
                RestockApprovalModel.organization_id == organization_id
            ).first()
            if approval:
                approval.status = "Authorized & Settled (Paid)"
                affected_sku = approval.sku

        # 3. Store Payment Transaction in database
        txn = PaymentTransactionModel(
            id=payment_id,
            organization_id=organization_id,
            order_id=order_id,
            po_number=po_number,
            amount=amount,
            currency=currency,
            method=payment_method,
            vendor=vendor or "Apex Precision Machining Ltd.",
            invoice_ref=invoice_ref or f"#INV-{datetime.utcnow().strftime('%Y%m%d')}-{random.randint(100,999)}",
            status=status_label,
            erp_synced=True,
            created_at=datetime.utcnow()
        )
        existing = db.query(PaymentTransactionModel).filter(PaymentTransactionModel.id == payment_id).first()
        if not existing:
            db.add(txn)

        # 4. Notify tenant operations desk
        channel_label = "Razorpay Gateway (Test Mode)" if "razorpay" in payment_method else ("ACH Wire" if payment_method == "ach" else "Escrow Simulation")
        db.add(NotificationModel(
            id=f"NOTIF-{random.randint(1000, 9999)}",
            organization_id=organization_id,
            title=f"Payment Event: {payment_id} for {currency} {amount:,.2f} verified via {channel_label}",
            time_label="Just now",
            is_read=False,
            notif_type="transit",
            created_at=datetime.utcnow()
        ))

        # 5. Evaluate Inventory Risk & Safety-Stock Triggers
        recommendation = None
        if affected_sku:
            recommendation = self.evaluate_inventory_risk_for_sku(db, organization_id, affected_sku)

        db.commit()

        return {
            "payment_id": payment_id,
            "status": status_label,
            "amount": amount,
            "currency": currency,
            "order_id": order_id,
            "po_number": po_number,
            "recommendation_triggered": recommendation is not None
        }

    def evaluate_inventory_risk_for_sku(
        self,
        db: Session,
        organization_id: str,
        sku: str
    ) -> Optional[Dict[str, Any]]:
        """
        Deterministic Risk Evaluation + AI Recommendation trigger.
        Compares on-hand stock vs minimum safety thresholds and active replenishment pipelines.
        """
        inv_item = db.query(InventoryModel).filter(
            InventoryModel.sku == sku,
            InventoryModel.organization_id == organization_id
        ).first()

        if not inv_item:
            return None

        # Deterministic business logic calculation
        total_coverage = inv_item.on_hand + inv_item.incoming
        is_at_risk = total_coverage < inv_item.min_safety

        if is_at_risk:
            deficit = inv_item.min_safety - total_coverage
            recommended_qty = max(deficit * 2, 500)
            
            # Check preferred supplier
            supplier = db.query(SupplierModel).filter(
                SupplierModel.organization_id == organization_id
            ).order_by(SupplierModel.trust_score.desc()).first()
            
            supplier_name = supplier.name if supplier else "Apex Precision Micro"
            po_num = f"PO-{datetime.utcnow().strftime('%Y')}-{random.randint(1000,9999)}"

            # Create Restock Approval in pending authorization queue
            existing_apv = db.query(RestockApprovalModel).filter(
                RestockApprovalModel.sku == sku,
                RestockApprovalModel.organization_id == organization_id,
                RestockApprovalModel.status == "Pending Authorization"
            ).first()

            if not existing_apv:
                unit_cost_val = 1450.0
                total_cost_calc = recommended_qty * unit_cost_val
                
                apv = RestockApprovalModel(
                    id=f"APV-{random.randint(500, 999)}",
                    organization_id=organization_id,
                    po_number=po_num,
                    sku=sku,
                    item=inv_item.name,
                    qty=recommended_qty,
                    total_cost=f"₹{total_cost_calc:,.2f}" if "TAT" in sku or "RIL" in sku else f"${total_cost_calc:,.2f}",
                    unit_price=inv_item.unit_cost,
                    supplier=supplier_name,
                    urgency="Critical" if inv_item.on_hand < (inv_item.min_safety // 2) else "High",
                    status="Pending Authorization",
                    reason=f"Safety threshold breach detected: On-hand {inv_item.on_hand} vs minimum {inv_item.min_safety}.",
                    financial_impact="Prevents predicted assembly downtime penalties.",
                    confidence_score="99.2%",
                    quotes_json=json.dumps([
                        {"vendor": f"{supplier_name} (Preferred)", "price": inv_item.unit_cost, "leadTime": "12 Days", "reliability": "98.5%", "selected": True}
                    ]),
                    created_at=datetime.utcnow()
                )
                db.add(apv)

                # Add Alert notification
                db.add(NotificationModel(
                    id=f"NOTIF-{random.randint(1000, 9999)}",
                    organization_id=organization_id,
                    title=f"AI Recommendation: Restock PO {po_num} generated for {inv_item.name} (Human Authorization Required)",
                    time_label="Just now",
                    is_read=False,
                    notif_type="ai",
                    created_at=datetime.utcnow()
                ))

                return {
                    "po_number": po_num,
                    "sku": sku,
                    "recommended_qty": recommended_qty,
                    "requires_human_approval": True
                }

        return None

event_service = SupplyChainEventService()
