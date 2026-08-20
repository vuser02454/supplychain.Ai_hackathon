import json
from datetime import datetime
from backend.database import SessionLocal, engine, Base
from backend.models import (
    OrganizationModel, UserModel, OrderModel, InventoryModel,
    SupplierModel, RestockApprovalModel, NotificationModel, PaymentTransactionModel
)

def init_db_and_seed():
    Base.metadata.create_all(bind=engine)
    db = SessionLocal()

    try:
        # 1. Seed Organizations
        orgs_data = [
            {
                "id": "org_tata_motors",
                "name": "Tata Motors",
                "domain": "tatamotors.com",
                "industry": "Automotive & Electric Mobility",
                "country": "India",
                "logo_url": "https://images.unsplash.com/photo-1617814076367-b759c7d7e738?w=100&auto=format&fit=crop&q=80",
                "is_active": True
            },
            {
                "id": "org_reliance",
                "name": "Reliance Industries",
                "domain": "ril.com",
                "industry": "Energy, Petrochemicals & Retail Logistics",
                "country": "India",
                "logo_url": "https://images.unsplash.com/photo-1541888946425-d0fbb18086f6?w=100&auto=format&fit=crop&q=80",
                "is_active": True
            },
            {
                "id": "org_infosys",
                "name": "Infosys",
                "domain": "infosys.com",
                "industry": "Digital Services & Global Cloud Infrastructure",
                "country": "India",
                "logo_url": "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=100&auto=format&fit=crop&q=80",
                "is_active": True
            },
            {
                "id": "org_wipro",
                "name": "Wipro",
                "domain": "wipro.com",
                "industry": "Information Technology & Enterprise Hardware",
                "country": "India",
                "logo_url": "https://images.unsplash.com/photo-1573164713988-8665fc963095?w=100&auto=format&fit=crop&q=80",
                "is_active": True
            },
            {
                "id": "org_nova_mfg",
                "name": "Nova Manufacturing",
                "domain": "novamfg.com",
                "industry": "Aerospace & High-Precision Robotics",
                "country": "United States",
                "logo_url": "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=100&auto=format&fit=crop&q=80",
                "is_active": True
            },
            {
                "id": "org_demo_ent",
                "name": "Demo Enterprise",
                "domain": "enterprise.com",
                "industry": "Global Supply Chain & Logistics",
                "country": "Global",
                "logo_url": "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=100&auto=format&fit=crop&q=80",
                "is_active": True
            }
        ]

        for org in orgs_data:
            existing = db.query(OrganizationModel).filter(OrganizationModel.id == org["id"]).first()
            if not existing:
                db.add(OrganizationModel(**org))
        db.commit()

        # 2. Seed Users
        users_data = [
            # Tata Motors Users
            {"organization_id": "org_tata_motors", "email": "rajesh.kumar@tatamotors.com", "name": "Rajesh Kumar", "role": "VP of Supply Chain & EV Logistics", "password": "admin123"},
            {"organization_id": "org_tata_motors", "email": "a.vance@tatamotors.com", "name": "Alexander Vance", "role": "Director of EV Operations", "password": "admin123"},
            
            # Reliance Users
            {"organization_id": "org_reliance", "email": "priya.sharma@ril.com", "name": "Priya Sharma", "role": "Chief Procurement Officer - Petrochem & Retail", "password": "admin123"},
            
            # Infosys Users
            {"organization_id": "org_infosys", "email": "rohit.mehta@infosys.com", "name": "Rohit Mehta", "role": "Global Infrastructure & Hardware Director", "password": "admin123"},

            # Wipro Users
            {"organization_id": "org_wipro", "email": "ananya.deshmukh@wipro.com", "name": "Ananya Deshmukh", "role": "Head of Enterprise Hardware Procurement", "password": "admin123"},

            # Nova Manufacturing Users
            {"organization_id": "org_nova_mfg", "email": "alex.vance@novamfg.com", "name": "Alexander Vance", "role": "VP of Global Logistics", "password": "admin123"},

            # Demo Enterprise Users
            {"organization_id": "org_demo_ent", "email": "admin@enterprise.com", "name": "Enterprise Admin", "role": "Global Operations Director", "password": "admin123"},
            {"organization_id": "org_demo_ent", "email": "a.vance@supplychain.ai", "name": "Alexander Vance", "role": "VP of Global Logistics", "password": "admin123"}
        ]

        for u in users_data:
            existing_user = db.query(UserModel).filter(UserModel.email == u["email"]).first()
            if not existing_user:
                db.add(UserModel(
                    organization_id=u["organization_id"],
                    email=u["email"],
                    name=u["name"],
                    role=u["role"],
                    password=u["password"],
                    avatar="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80"
                ))
            else:
                existing_user.organization_id = u["organization_id"]
                existing_user.name = u["name"]
                existing_user.role = u["role"]
                existing_user.password = u["password"]
        db.commit()

        # 3. Seed Tenant-Specific Orders
        if db.query(OrderModel).count() == 0 or not db.query(OrderModel).filter(OrderModel.organization_id == "org_tata_motors").first():
            db.query(OrderModel).delete()
            orders_data = [
                # --- TATA MOTORS ORDERS ---
                {
                    "id": "ORD-TAT-8942",
                    "organization_id": "org_tata_motors",
                    "item": "Lithium-ion High Voltage Battery Packs (Tata Nexon EV)",
                    "sku": "SKU-TAT-EV-884",
                    "supplier": "Tata AutoComp Systems Ltd.",
                    "origin": "Pune GigaAssembly, IN",
                    "destination": "Sanand EV Plant, Gujarat",
                    "carrier": "Tata Logistics Freight",
                    "status": "In Transit",
                    "status_color": "tertiary",
                    "eta": "Oct 24, 2026",
                    "progress": 68,
                    "value": "₹4,20,00,000",
                    "priority": "High",
                    "timeline": [
                        {"time": "Oct 12, 08:30", "title": "Pune Factory Dispatch", "desc": "Pre-delivery battery health inspection verified", "done": True},
                        {"time": "Oct 15, 14:00", "title": "National Highway Corridor Transit", "desc": "Dedicated temperature-controlled multi-axle freight", "done": True},
                        {"time": "Oct 24, Scheduled", "title": "Sanand Plant Docking", "desc": "Direct line feed to Chassis Mount Assembly", "done": False}
                    ]
                },
                {
                    "id": "ORD-TAT-8939",
                    "organization_id": "org_tata_motors",
                    "item": "Drive Controller ECU Semiconductor Modules",
                    "sku": "SKU-TAT-ECU-201",
                    "supplier": "Apex Precision Micro (TW)",
                    "origin": "Hsinchu, TW",
                    "destination": "Pune R&D and Production Hub",
                    "carrier": "FedEx Custom Critical Air",
                    "status": "Customs Hold",
                    "status_color": "error",
                    "eta": "Oct 22, 2026",
                    "progress": 45,
                    "value": "₹1,85,00,000",
                    "priority": "Critical",
                    "timeline": [
                        {"time": "Oct 16, 06:00", "title": "Air Cargo Dispatched TW-881", "desc": "Departed Taoyuan International", "done": True},
                        {"time": "Oct 18, 22:30", "title": "Mumbai Air Cargo Complex Hold", "desc": "Customs duty assessment & BIS conformance check", "done": True},
                        {"time": "Oct 22, Scheduled", "title": "Autonomous Release Clearance", "desc": "Direct bond transfer to Pune facility", "done": False}
                    ]
                },
                {
                    "id": "ORD-TAT-8935",
                    "organization_id": "org_tata_motors",
                    "item": "Ultra-High Tensile Stamping Steel Coils",
                    "sku": "SKU-TAT-STL-102",
                    "supplier": "Tata Steel Ltd. (Jamshedpur)",
                    "origin": "Jamshedpur Works, IN",
                    "destination": "Jamshedpur Commercial Vehicle Assembly",
                    "carrier": "Indian Railways Freight Rake",
                    "status": "Delivered",
                    "status_color": "primary",
                    "eta": "Oct 19, 2026",
                    "progress": 100,
                    "value": "₹3,40,00,000",
                    "priority": "Medium",
                    "timeline": [
                        {"time": "Oct 14, 09:00", "title": "Rake Loaded at Jamshedpur Siding", "desc": "1,200 metric tonnes coil steel", "done": True},
                        {"time": "Oct 19, 11:30", "title": "Unloaded & Dock Verified", "desc": "Zero thickness variance on acoustic scan", "done": True}
                    ]
                },

                # --- RELIANCE INDUSTRIES ORDERS ---
                {
                    "id": "ORD-RIL-5501",
                    "organization_id": "org_reliance",
                    "item": "Precious Metal Hydro-Cracking Catalysts",
                    "sku": "SKU-RIL-CAT-901",
                    "supplier": "Rotterdam Specialty Chemicals",
                    "origin": "Rotterdam Europort, NL",
                    "destination": "Jamnagar Refining Complex, Gujarat",
                    "carrier": "Hapag-Lloyd Ocean Vessel",
                    "status": "In Transit",
                    "status_color": "tertiary",
                    "eta": "Nov 04, 2026",
                    "progress": 55,
                    "value": "₹8,90,00,000",
                    "priority": "Critical",
                    "timeline": [
                        {"time": "Oct 10, 10:00", "title": "Berth Clearance Rotterdam", "desc": "Hazardous Class 4 cargo container sealed", "done": True},
                        {"time": "Nov 04, Scheduled", "title": "Offloading at Sikka Port", "desc": "Direct pipeline transfer to Refinery Train 3", "done": False}
                    ]
                },
                {
                    "id": "ORD-RIL-5502",
                    "organization_id": "org_reliance",
                    "item": "Retail Automated High-Speed Sorter Arms",
                    "sku": "SKU-RIL-RET-112",
                    "supplier": "Siemens Automation Logistics",
                    "origin": "Munich, DE",
                    "destination": "Reliance Retail Mega Fulfillment Center, Bhiwandi",
                    "carrier": "Lufthansa Cargo Air",
                    "status": "In Transit",
                    "status_color": "tertiary",
                    "eta": "Oct 26, 2026",
                    "progress": 78,
                    "value": "₹2,10,00,000",
                    "priority": "High",
                    "timeline": [
                        {"time": "Oct 18, 14:00", "title": "Frankfurt Airport Departed", "desc": "Flight LH-8201", "done": True},
                        {"time": "Oct 26, Scheduled", "title": "Bhiwandi Hub Commissioning", "desc": "Installation crew on standby", "done": False}
                    ]
                },

                # --- INFOSYS ORDERS ---
                {
                    "id": "ORD-INF-7710",
                    "organization_id": "org_infosys",
                    "item": "High-Density AI GPU Server Racks (H100/B200)",
                    "sku": "SKU-INF-SRV-990",
                    "supplier": "Dell Enterprise Direct (Austin)",
                    "origin": "Austin, TX, US",
                    "destination": "Infosys Bengaluru Data Center (DC-4)",
                    "carrier": "Singapore Airlines Cargo",
                    "status": "In Transit",
                    "status_color": "tertiary",
                    "eta": "Oct 25, 2026",
                    "progress": 85,
                    "value": "₹12,40,00,000",
                    "priority": "Critical",
                    "timeline": [
                        {"time": "Oct 15, 08:00", "title": "Factory Tested & Sealed Austin", "desc": "Full burn-in benchmark 100% pass", "done": True},
                        {"time": "Oct 25, Scheduled", "title": "Bengaluru Electronic City Delivery", "desc": "Armored data transit convoy", "done": False}
                    ]
                },

                # --- NOVA MANUFACTURING ORDERS ---
                {
                    "id": "ORD-8942",
                    "organization_id": "org_nova_mfg",
                    "item": "Lithium-ion Battery Packs (500 kWh)",
                    "sku": "SKU-BAT-884",
                    "supplier": "Shenzhen TechCorp",
                    "origin": "Shenzhen, CN (Port of Yantian)",
                    "destination": "Chicago Distribution Hub (ORD-3)",
                    "carrier": "Maersk Logistics (Vessel: MSC Oscar)",
                    "status": "In Transit",
                    "status_color": "tertiary",
                    "eta": "Oct 24, 2026",
                    "progress": 68,
                    "value": "$348,000",
                    "priority": "High",
                    "timeline": [
                        {"time": "Oct 12, 08:30", "title": "Factory Dispatch", "desc": "Loaded into container #CN-9921", "done": True},
                        {"time": "Oct 24, 18:00", "title": "Chicago Hub Delivery", "desc": "BNSF Railway intermodal freight", "done": False}
                    ]
                },
                {
                    "id": "ORD-8939",
                    "organization_id": "org_nova_mfg",
                    "item": "Edge TPU AI Semiconductor Modules",
                    "sku": "SKU-SEM-404",
                    "supplier": "Apex Precision Micro",
                    "origin": "Hsinchu, TW",
                    "destination": "Munich Assembly Facility",
                    "carrier": "FedEx Custom Critical Air",
                    "status": "Customs Hold",
                    "status_color": "error",
                    "eta": "Oct 21, 2026",
                    "progress": 45,
                    "value": "$580,000",
                    "priority": "Critical",
                    "timeline": [
                        {"time": "Oct 16, 06:00", "title": "Shipped via Air Cargo TW-881", "desc": "Departed Taoyuan International", "done": True},
                        {"time": "Oct 21, Scheduled", "title": "Ground Delivery to Munich", "desc": "Dedicated armored van", "done": False}
                    ]
                },

                # --- DEMO ENTERPRISE ORDERS ---
                {
                    "id": "ORD-DEMO-101",
                    "organization_id": "org_demo_ent",
                    "item": "Autonomous Warehouse Robotic AGVs",
                    "sku": "SKU-ROB-101",
                    "supplier": "Kuka Robotics Global",
                    "origin": "Augsburg, DE",
                    "destination": "Global Tech Hub 1",
                    "carrier": "DHL Express Global",
                    "status": "In Transit",
                    "status_color": "tertiary",
                    "eta": "Oct 27, 2026",
                    "progress": 70,
                    "value": "$450,000",
                    "priority": "High",
                    "timeline": [
                        {"time": "Oct 14", "title": "Factory Verification", "desc": "Certified AGV payload calibration", "done": True},
                        {"time": "Oct 27", "title": "Arrival & Setup", "desc": "On-site engineer deployment", "done": False}
                    ]
                }
            ]

            for od in orders_data:
                db.add(OrderModel(
                    id=od["id"],
                    organization_id=od["organization_id"],
                    item=od["item"],
                    sku=od["sku"],
                    supplier=od["supplier"],
                    origin=od["origin"],
                    destination=od["destination"],
                    carrier=od["carrier"],
                    status=od["status"],
                    status_color=od["status_color"],
                    eta=od["eta"],
                    progress=od["progress"],
                    value=od["value"],
                    priority=od["priority"],
                    timeline_json=json.dumps(od["timeline"])
                ))
            db.commit()

        # 4. Seed Tenant-Specific Inventory
        if db.query(InventoryModel).count() == 0 or not db.query(InventoryModel).filter(InventoryModel.organization_id == "org_tata_motors").first():
            db.query(InventoryModel).delete()
            inv_data = [
                # Tata Motors Inventory
                {"organization_id": "org_tata_motors", "sku": "SKU-TAT-EV-884", "name": "Lithium-ion High Voltage Battery Pack (Nexon EV)", "category": "EV Powertrain", "warehouse": "Sanand GigaHub", "on_hand": 1420, "min_safety": 1200, "incoming": 600, "unit_cost": "₹2,95,000", "turnover": "14.2x/yr", "status": "Optimal", "status_color": "tertiary"},
                {"organization_id": "org_tata_motors", "sku": "SKU-TAT-ECU-201", "name": "Drive Controller ECU Microchips (Dual-Core)", "category": "Semiconductors", "warehouse": "Pune Electronic Center", "on_hand": 180, "min_safety": 350, "incoming": 400, "unit_cost": "₹45,000", "turnover": "18.5x/yr", "status": "Critical Low", "status_color": "error"},
                {"organization_id": "org_tata_motors", "sku": "SKU-TAT-STL-102", "name": "High-Tensile Galvanized Chassis Steel", "category": "Raw Metals", "warehouse": "Jamshedpur Siding Hub", "on_hand": 5400, "min_safety": 3000, "incoming": 2500, "unit_cost": "₹82,000/ton", "turnover": "8.1x/yr", "status": "Optimal", "status_color": "tertiary"},
                {"organization_id": "org_tata_motors", "sku": "SKU-TAT-MOT-412", "name": "Permanent Magnet Synchronous Traction Motors", "category": "EV Motors", "warehouse": "Pune Main Plant", "on_hand": 620, "min_safety": 800, "incoming": 300, "unit_cost": "₹1,20,000", "turnover": "11.0x/yr", "status": "Warning", "status_color": "primary-container"},

                # Reliance Inventory
                {"organization_id": "org_reliance", "sku": "SKU-RIL-CAT-901", "name": "Precious Metal Hydro-Cracking Catalyst", "category": "Refinery Chemicals", "warehouse": "Jamnagar Mega Complex", "on_hand": 310, "min_safety": 250, "incoming": 200, "unit_cost": "₹4,45,000", "turnover": "6.2x/yr", "status": "Optimal", "status_color": "tertiary"},
                {"organization_id": "org_reliance", "sku": "SKU-RIL-POL-441", "name": "High-Density Polypropylene Pellets (Grade A)", "category": "Polymers", "warehouse": "Hazira Polymer Siding", "on_hand": 18200, "min_safety": 15000, "incoming": 8000, "unit_cost": "₹94,000/ton", "turnover": "22.4x/yr", "status": "Optimal", "status_color": "tertiary"},
                {"organization_id": "org_reliance", "sku": "SKU-RIL-RET-112", "name": "Automated Sorter Optical Scanner Heads", "category": "Retail Automation", "warehouse": "Bhiwandi Mega DC", "on_hand": 45, "min_safety": 80, "incoming": 60, "unit_cost": "₹1,80,000", "turnover": "16.8x/yr", "status": "Warning", "status_color": "primary-container"},

                # Infosys Inventory
                {"organization_id": "org_infosys", "sku": "SKU-INF-SRV-990", "name": "Enterprise AI Compute GPU Node (8x H100)", "category": "AI Compute", "warehouse": "Bengaluru DC-4", "on_hand": 38, "min_safety": 50, "incoming": 40, "unit_cost": "₹28,00,000", "turnover": "9.4x/yr", "status": "Warning", "status_color": "primary-container"},
                {"organization_id": "org_infosys", "sku": "SKU-INF-FIB-303", "name": "Single-Mode 100G Armored Fiber Cable (10km)", "category": "Networking", "warehouse": "Hyderabad Campus", "on_hand": 120, "min_safety": 90, "incoming": 50, "unit_cost": "₹1,50,000", "turnover": "14.1x/yr", "status": "Optimal", "status_color": "tertiary"},

                # Nova Mfg Inventory
                {"organization_id": "org_nova_mfg", "sku": "SKU-BAT-884", "name": "Lithium-ion Battery Pack (500 kWh)", "category": "Energy Storage", "warehouse": "Chicago Hub (ORD-3)", "on_hand": 1420, "min_safety": 1200, "incoming": 500, "unit_cost": "$245.00", "turnover": "12.4x/yr", "status": "Optimal", "status_color": "tertiary"},
                {"organization_id": "org_nova_mfg", "sku": "SKU-SEM-404", "name": "Edge TPU AI Semiconductor Modules", "category": "Microchips", "warehouse": "Munich Assembly Facility", "on_hand": 180, "min_safety": 350, "incoming": 400, "unit_cost": "$1,450.00", "turnover": "18.2x/yr", "status": "Critical Low", "status_color": "error"},

                # Demo Enterprise Inventory
                {"organization_id": "org_demo_ent", "sku": "SKU-ROB-101", "name": "Autonomous Warehouse Robotic AGVs", "category": "Robotics", "warehouse": "Central Facility", "on_hand": 42, "min_safety": 30, "incoming": 15, "unit_cost": "$30,000", "turnover": "7.5x/yr", "status": "Optimal", "status_color": "tertiary"}
            ]
            for item in inv_data:
                db.add(InventoryModel(**item))
            db.commit()

        # 5. Seed Tenant-Specific Suppliers
        if db.query(SupplierModel).count() == 0 or not db.query(SupplierModel).filter(SupplierModel.organization_id == "org_tata_motors").first():
            db.query(SupplierModel).delete()
            sup_data = [
                # Tata Motors Suppliers
                {"id": "SUP-TAT-01", "organization_id": "org_tata_motors", "name": "Tata AutoComp Systems Ltd.", "location": "Pune, IN", "category": "EV Powertrains & Batteries", "vetted": True, "otif": "99.4%", "defect_rate": "0.008%", "trust_score": 98, "active_contracts": 6, "lead_time_days": 7, "avatar": "factory"},
                {"id": "SUP-TAT-02", "organization_id": "org_tata_motors", "name": "Apex Precision Micro (TW)", "location": "Hsinchu, TW", "category": "Semiconductors & ECU Modules", "vetted": True, "otif": "96.8%", "defect_rate": "0.021%", "trust_score": 94, "active_contracts": 4, "lead_time_days": 18, "avatar": "memory"},
                {"id": "SUP-TAT-03", "organization_id": "org_tata_motors", "name": "Tata Steel Special Products", "location": "Jamshedpur, IN", "category": "High-Grade Chassis Steel", "vetted": True, "otif": "99.7%", "defect_rate": "0.002%", "trust_score": 99, "active_contracts": 8, "lead_time_days": 5, "avatar": "shield"},
                {"id": "SUP-TAT-04", "organization_id": "org_tata_motors", "name": "Bosch Mobility India", "location": "Bengaluru, IN", "category": "Braking & Sensors", "vetted": True, "otif": "98.2%", "defect_rate": "0.011%", "trust_score": 96, "active_contracts": 3, "lead_time_days": 12, "avatar": "precision_manufacturing"},

                # Reliance Suppliers
                {"id": "SUP-RIL-01", "organization_id": "org_reliance", "name": "Rotterdam Specialty Chemicals", "location": "Rotterdam, NL", "category": "Hydro-Processing Catalysts", "vetted": True, "otif": "98.8%", "defect_rate": "0.004%", "trust_score": 97, "active_contracts": 5, "lead_time_days": 21, "avatar": "science"},
                {"id": "SUP-RIL-02", "organization_id": "org_reliance", "name": "Siemens Automation India", "location": "Mumbai, IN", "category": "Industrial Robotics & Scanners", "vetted": True, "otif": "99.1%", "defect_rate": "0.006%", "trust_score": 98, "active_contracts": 4, "lead_time_days": 14, "avatar": "precision_manufacturing"},

                # Infosys Suppliers
                {"id": "SUP-INF-01", "organization_id": "org_infosys", "name": "Dell Enterprise Direct", "location": "Austin, TX, US", "category": "AI GPU Compute Servers", "vetted": True, "otif": "99.2%", "defect_rate": "0.003%", "trust_score": 98, "active_contracts": 5, "lead_time_days": 14, "avatar": "memory"},
                {"id": "SUP-INF-02", "organization_id": "org_infosys", "name": "Cisco Systems Global", "location": "San Jose, CA, US", "category": "Optical Routing Hardware", "vetted": True, "otif": "98.9%", "defect_rate": "0.005%", "trust_score": 97, "active_contracts": 3, "lead_time_days": 10, "avatar": "router"},

                # Nova Mfg Suppliers
                {"id": "SUP-NOVA-01", "organization_id": "org_nova_mfg", "name": "Shenzhen TechCorp", "location": "Shenzhen, CN", "category": "Energy & Batteries", "vetted": True, "otif": "99.4%", "defect_rate": "0.012%", "trust_score": 98, "active_contracts": 4, "lead_time_days": 14, "avatar": "factory"},

                # Demo Enterprise Suppliers
                {"id": "SUP-DEMO-01", "organization_id": "org_demo_ent", "name": "Global Industrial Tech Corp", "location": "Chicago, US", "category": "Logistics Systems", "vetted": True, "otif": "99.0%", "defect_rate": "0.010%", "trust_score": 96, "active_contracts": 2, "lead_time_days": 14, "avatar": "factory"}
            ]
            for sup in sup_data:
                db.add(SupplierModel(**sup))
            db.commit()

        # 6. Seed Tenant-Specific Approvals
        if db.query(RestockApprovalModel).count() == 0 or not db.query(RestockApprovalModel).filter(RestockApprovalModel.organization_id == "org_tata_motors").first():
            db.query(RestockApprovalModel).delete()
            apv_data = [
                # Tata Motors Approval
                {
                    "id": "APV-TAT-401",
                    "organization_id": "org_tata_motors",
                    "po_number": "PO-TATA-2026-9921",
                    "sku": "SKU-TAT-ECU-201",
                    "item": "Drive Controller ECU Microchips (Dual-Core)",
                    "qty": 600,
                    "total_cost": "₹2,70,00,000",
                    "unit_price": "₹45,000.00",
                    "supplier": "Apex Precision Micro (TW)",
                    "urgency": "Critical",
                    "status": "Pending Authorization",
                    "reason": "Predicted +52% demand surge for Tata Nexon EV across Indian festive quarter.",
                    "financial_impact": "Prevents estimated ₹18.5 Crore EV assembly line downtime penalties.",
                    "confidence_score": "99.4%",
                    "quotes": [
                        {"vendor": "Apex Precision (Preferred)", "price": "₹45,000/unit", "leadTime": "12 Days", "reliability": "99.2%", "selected": True},
                        {"vendor": "GlobalSilicon EU", "price": "₹52,000/unit", "leadTime": "18 Days", "reliability": "94.0%", "selected": False},
                        {"vendor": "Eastern Micro Foundry", "price": "₹41,000/unit", "leadTime": "35 Days", "reliability": "89.5%", "selected": False}
                    ]
                },
                # Reliance Approval
                {
                    "id": "APV-RIL-101",
                    "organization_id": "org_reliance",
                    "po_number": "PO-RIL-2026-7840",
                    "sku": "SKU-RIL-CAT-901",
                    "item": "Precious Metal Hydro-Cracking Catalyst",
                    "qty": 200,
                    "total_cost": "₹8,90,00,000",
                    "unit_price": "₹4,45,000.00",
                    "supplier": "Rotterdam Specialty Chemicals",
                    "urgency": "High",
                    "status": "Pending Authorization",
                    "reason": "Jamnagar Train 3 scheduled decoking & catalyst replacement cycle.",
                    "financial_impact": "Secures continuous high-yield Euro-VI diesel output.",
                    "confidence_score": "98.9%",
                    "quotes": [
                        {"vendor": "Rotterdam Specialty Chemicals", "price": "₹4,45,000/unit", "leadTime": "21 Days", "reliability": "98.8%", "selected": True},
                        {"vendor": "Gulf Catalysts FZE", "price": "₹4,60,000/unit", "leadTime": "28 Days", "reliability": "95.2%", "selected": False}
                    ]
                },
                # Nova Mfg Approval
                {
                    "id": "APV-401",
                    "organization_id": "org_nova_mfg",
                    "po_number": "PO-2026-9921",
                    "sku": "SKU-SEM-404",
                    "item": "Edge TPU AI Semiconductor Modules",
                    "qty": 600,
                    "total_cost": "$870,000",
                    "unit_price": "$1,450.00",
                    "supplier": "Apex Precision Micro",
                    "urgency": "Critical",
                    "status": "Pending Authorization",
                    "reason": "Predicted +48% demand surge across European automotive plants in Q4",
                    "financial_impact": "Prevents estimated $4.2M line-down penalties at Munich facility",
                    "confidence_score": "99.4%",
                    "quotes": [
                        {"vendor": "Apex Precision (Preferred)", "price": "$1,450/unit", "leadTime": "12 Days", "reliability": "99.2%", "selected": True},
                        {"vendor": "GlobalSilicon EU", "price": "$1,620/unit", "leadTime": "18 Days", "reliability": "94.0%", "selected": False}
                    ]
                }
            ]
            for a in apv_data:
                quotes = a.pop("quotes")
                db.add(RestockApprovalModel(**a, quotes_json=json.dumps(quotes)))
            db.commit()

        # 7. Seed Tenant Notifications
        if db.query(NotificationModel).count() == 0 or not db.query(NotificationModel).filter(NotificationModel.organization_id == "org_tata_motors").first():
            db.query(NotificationModel).delete()
            notifs = [
                {"id": "NOTIF-TAT-1", "organization_id": "org_tata_motors", "title": "Tata Motors: Autonomous PO-TATA-2026-9921 drafted for EV chips", "time_label": "10m ago", "is_read": False, "notif_type": "ai"},
                {"id": "NOTIF-TAT-2", "organization_id": "org_tata_motors", "title": "Sanand Plant dispatch cleared for ORD-TAT-8942", "time_label": "42m ago", "is_read": False, "notif_type": "transit"},
                {"id": "NOTIF-TAT-3", "organization_id": "org_tata_motors", "title": "Customs inspection pending at Mumbai Cargo Terminal for ECU shipment", "time_label": "2h ago", "is_read": False, "notif_type": "alert"},

                {"id": "NOTIF-RIL-1", "organization_id": "org_reliance", "title": "Reliance: Jamnagar Refinery catalyst reorder threshold reached", "time_label": "15m ago", "is_read": False, "notif_type": "ai"},
                {"id": "NOTIF-INF-1", "organization_id": "org_infosys", "title": "Infosys: DC-4 GPU AI Server Racks in transit from Austin", "time_label": "30m ago", "is_read": False, "notif_type": "transit"}
            ]
            for n in notifs:
                db.add(NotificationModel(**n))
            db.commit()

    finally:
        db.close()
