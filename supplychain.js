/**
 * SupplyChain.AI — Unified Enterprise Client Engine
 * Handles state management, real-time cross-module workflows,
 * dynamic search/filtering, modals, notifications, and AI Copilot.
 */

(function () {
  'use strict';

  // --- 1. DEFAULT DATA INITIALIZATION ---
  const DEFAULT_STATE = {
    user: {
      name: 'Alexander Vance',
      role: 'VP of Global Logistics',
      email: 'a.vance@supplychain.ai',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
      authenticated: true
    },
    kpi: {
      todayOrders: 1248,
      todayOrdersChange: '+14.2%',
      costSavings: '$1.42M',
      savingsChange: '+8.4%',
      globalOtif: '98.2%',
      otifChange: '+1.8%',
      stockoutRisk: 'Low (2.1%)',
      activeAirShipments: 42,
      activeOceanShipments: 128,
      activeTruckShipments: 310
    },
    orders: [
      {
        id: 'ORD-8942',
        item: 'Lithium-ion Battery Packs (500 kWh)',
        sku: 'SKU-BAT-884',
        supplier: 'Shenzhen TechCorp',
        origin: 'Shenzhen, CN (Port of Yantian)',
        destination: 'Chicago Distribution Hub (ORD-3)',
        carrier: 'Maersk Logistics (Vessel: MSC Oscar)',
        status: 'In Transit',
        statusColor: 'tertiary',
        eta: 'Oct 24, 2026',
        progress: 68,
        value: '$348,000',
        priority: 'High',
        timeline: [
          { time: 'Oct 12, 08:30', title: 'Factory Dispatch', desc: 'Loaded into sealed container #CN-9921', done: true },
          { time: 'Oct 14, 14:15', title: 'Customs Clearance (Export)', desc: 'Port of Yantian export inspection passed', done: true },
          { time: 'Oct 18, 03:00', title: 'Trans-Pacific Ocean Transit', desc: 'Vessel MSC Oscar on schedule across Pacific Route 4', done: true },
          { time: 'Oct 22, 11:00', title: 'Port of Long Beach Arrival', desc: 'Berthing scheduled at Pier G', done: false },
          { time: 'Oct 24, 18:00', title: 'Final Mile Rail & Warehouse Delivery', desc: 'BNSF Railway intermodal freight to Chicago', done: false }
        ]
      },
      {
        id: 'ORD-8941',
        item: 'Bio-Polymer Heavy Shipping Pallets',
        sku: 'SKU-MAT-102',
        supplier: 'Nordic Packaging Solutions',
        origin: 'Oslo, NO',
        destination: 'Rotterdam Europort Terminal',
        carrier: 'DHL Global Forwarding',
        status: 'Delivered',
        statusColor: 'primary',
        eta: 'Oct 19, 2026',
        progress: 100,
        value: '$64,500',
        priority: 'Medium',
        timeline: [
          { time: 'Oct 15, 09:00', title: 'Dispatched from Oslo Facility', desc: 'Cargo verified and manifest filed', done: true },
          { time: 'Oct 17, 16:00', title: 'North Sea Ferry Transit', desc: 'Crossed to Netherlands corridor', done: true },
          { time: 'Oct 19, 10:45', title: 'Signed & Delivered at Rotterdam Hub', desc: 'Dock 14 receiver accepted with 0 defects', done: true }
        ]
      },
      {
        id: 'ORD-8939',
        item: 'Edge TPU AI Semiconductor Modules',
        sku: 'SKU-SEM-404',
        supplier: 'Apex Precision Micro',
        origin: 'Hsinchu, TW',
        destination: 'Munich Assembly Facility',
        carrier: 'FedEx Custom Critical Air',
        status: 'Customs Hold',
        statusColor: 'error',
        eta: 'Oct 21, 2026',
        progress: 45,
        value: '$580,000',
        priority: 'Critical',
        timeline: [
          { time: 'Oct 16, 06:00', title: 'Shipped via Air Cargo TW-881', desc: 'Departed Taoyuan International', done: true },
          { time: 'Oct 17, 22:30', title: 'Frankfurt Airport Terminal 2 Inspection', desc: 'Held for dual-use technology declaration review', done: true },
          { time: 'Oct 20, Pending', title: 'AI Autonomous Clearance Filing', desc: 'Autonomous re-submission of EU compliance annex VII', done: false },
          { time: 'Oct 21, Scheduled', title: 'Final Ground Delivery to Munich', desc: 'Dedicated armored transit van', done: false }
        ]
      },
      {
        id: 'ORD-8935',
        item: 'Industrial Grade Cobalt Wire (Grade 5)',
        sku: 'SKU-RAW-772',
        supplier: 'Katanga Cobalt Refineries',
        origin: 'Kolwezi, CD',
        destination: 'Austin GigaFactory',
        carrier: 'Hapag-Lloyd Ocean',
        status: 'In Transit',
        statusColor: 'tertiary',
        eta: 'Nov 02, 2026',
        progress: 35,
        value: '$890,000',
        priority: 'High',
        timeline: [
          { time: 'Oct 08, 10:00', title: 'Mine Gate Origin Clearance', desc: 'Chain of custody digital stamp verified', done: true },
          { time: 'Oct 13, 19:20', title: 'Loaded at Port of Durban', desc: 'Vessel Berlin Express departed', done: true },
          { time: 'Oct 28, Expected', title: 'Arrival Port of Houston', desc: 'Offloading at Bayport Container Terminal', done: false },
          { time: 'Nov 02, Expected', title: 'Arrival Austin Facility', desc: 'Secure heavy-freight convoy', done: false }
        ]
      },
      {
        id: 'ORD-8930',
        item: 'Thermal Ceramic Heat Shields (2000C)',
        sku: 'SKU-AER-919',
        supplier: 'Nippon Carbon Advanced',
        origin: 'Yokohama, JP',
        destination: 'Seattle Aerospace Facility',
        carrier: 'Nippon Express Air Cargo',
        status: 'In Transit',
        statusColor: 'tertiary',
        eta: 'Oct 23, 2026',
        progress: 82,
        value: '$412,000',
        priority: 'Medium',
        timeline: [
          { time: 'Oct 17, 11:30', title: 'Picked up Yokohama Works', desc: 'Climate controlled packing', done: true },
          { time: 'Oct 18, 20:00', title: 'Tokyo Narita Air Cargo Departed', desc: 'Flight JL-6002', done: true },
          { time: 'Oct 19, 14:00', title: 'Cleared US Customs SEA-TAC', desc: 'Inspection cleared with zero duties pending', done: true },
          { time: 'Oct 23, Scheduled', title: 'Final Facility Docking', desc: 'Scheduled delivery window 09:00 - 12:00', done: false }
        ]
      }
    ],
    inventory: [
      {
        sku: 'SKU-BAT-884',
        name: 'Lithium-ion Battery Pack (500 kWh)',
        category: 'Energy Storage',
        warehouse: 'Chicago Hub (ORD-3)',
        onHand: 1420,
        minSafety: 1200,
        incoming: 500,
        unitCost: '$245.00',
        turnover: '12.4x/yr',
        status: 'Optimal',
        statusColor: 'tertiary'
      },
      {
        sku: 'SKU-SEM-404',
        name: 'Edge TPU AI Semiconductor Modules',
        category: 'Microchips',
        warehouse: 'Munich Assembly Facility',
        onHand: 180,
        minSafety: 350,
        incoming: 400,
        unitCost: '$1,450.00',
        turnover: '18.2x/yr',
        status: 'Critical Low',
        statusColor: 'error'
      },
      {
        sku: 'SKU-RAW-772',
        name: 'Industrial Grade Cobalt Wire (Grade 5)',
        category: 'Raw Materials',
        warehouse: 'Austin GigaFactory',
        onHand: 4200,
        minSafety: 3000,
        incoming: 2000,
        unitCost: '$89.00',
        turnover: '6.8x/yr',
        status: 'Optimal',
        statusColor: 'tertiary'
      },
      {
        sku: 'SKU-MAT-102',
        name: 'Bio-Polymer Heavy Shipping Pallets',
        category: 'Packaging',
        warehouse: 'Rotterdam Europort',
        onHand: 840,
        minSafety: 800,
        incoming: 1200,
        unitCost: '$42.00',
        turnover: '24.1x/yr',
        status: 'Warning',
        statusColor: 'primary-container'
      },
      {
        sku: 'SKU-AER-919',
        name: 'Thermal Ceramic Heat Shields (2000C)',
        category: 'Aerospace Components',
        warehouse: 'Seattle Aerospace Facility',
        onHand: 310,
        minSafety: 250,
        incoming: 150,
        unitCost: '$920.00',
        turnover: '8.4x/yr',
        status: 'Optimal',
        statusColor: 'tertiary'
      },
      {
        sku: 'SKU-ELE-301',
        name: 'Gallium Nitride Power Inverters 400V',
        category: 'Power Electronics',
        warehouse: 'Tokyo East Hub',
        onHand: 620,
        minSafety: 900,
        incoming: 0,
        unitCost: '$310.00',
        turnover: '15.9x/yr',
        status: 'Warning',
        statusColor: 'primary-container'
      }
    ],
    suppliers: [
      {
        id: 'SUP-01',
        name: 'Shenzhen TechCorp',
        location: 'Shenzhen, CN',
        category: 'Energy & Batteries',
        vetted: true,
        otif: '99.4%',
        defectRate: '0.012%',
        trustScore: 98,
        activeContracts: 4,
        leadTimeDays: 14,
        avatar: 'factory'
      },
      {
        id: 'SUP-02',
        name: 'Nordic Packaging Solutions',
        location: 'Oslo, NO',
        category: 'Sustainable Materials',
        vetted: true,
        otif: '98.1%',
        defectRate: '0.005%',
        trustScore: 96,
        activeContracts: 2,
        leadTimeDays: 7,
        avatar: 'inventory_2'
      },
      {
        id: 'SUP-03',
        name: 'Apex Precision Micro',
        location: 'Hsinchu, TW',
        category: 'Semiconductors & AI',
        vetted: true,
        otif: '96.8%',
        defectRate: '0.024%',
        trustScore: 94,
        activeContracts: 6,
        leadTimeDays: 21,
        avatar: 'memory'
      },
      {
        id: 'SUP-04',
        name: 'Katanga Cobalt Refineries',
        location: 'Kolwezi, CD',
        category: 'Raw Metals',
        vetted: true,
        otif: '94.2%',
        defectRate: '0.040%',
        trustScore: 91,
        activeContracts: 3,
        leadTimeDays: 28,
        avatar: 'shield'
      },
      {
        id: 'SUP-05',
        name: 'Nippon Carbon Advanced',
        location: 'Yokohama, JP',
        category: 'Advanced Composites',
        vetted: true,
        otif: '99.8%',
        defectRate: '0.001%',
        trustScore: 99,
        activeContracts: 5,
        leadTimeDays: 10,
        avatar: 'precision_manufacturing'
      }
    ],
    approvals: [
      {
        id: 'APV-401',
        poNumber: 'PO-2026-9921',
        sku: 'SKU-SEM-404',
        item: 'Edge TPU AI Semiconductor Modules',
        qty: 600,
        totalCost: '$870,000',
        unitPrice: '$1,450.00',
        supplier: 'Apex Precision Micro',
        urgency: 'Critical',
        status: 'Pending Authorization',
        reason: 'Predicted +48% demand surge across European automotive plants in Q4',
        financialImpact: 'Prevents estimated $4.2M line-down penalties at Munich facility',
        confidenceScore: '99.4%',
        quotes: [
          { vendor: 'Apex Precision (Preferred)', price: '$1,450/unit', leadTime: '12 Days', reliability: '99.2%', selected: true },
          { vendor: 'GlobalSilicon EU', price: '$1,620/unit', leadTime: '18 Days', reliability: '94.0%', selected: false },
          { vendor: 'Eastern Micro Foundry', price: '$1,380/unit', leadTime: '35 Days', reliability: '89.5%', selected: false }
        ]
      }
    ],
    aiRecommendations: [
      {
        id: 'REC-101',
        title: 'Autonomous Restock: Expedite Edge TPU Silicon',
        category: 'Predictive Restock',
        impact: 'High ROI & Stockout Shield',
        urgency: 'Immediate',
        confidence: '99.4%',
        projectedSavings: '$4,200,000 Risk Avoidance',
        summary: 'APAC supply chain telemetry detects 4-day shipping bottleneck at Kaohsiung port. Demand forecast indicates German assembly lines will exhaust Munich inventory in 9 days.',
        actionLabel: 'Accept & Generate Restock Order',
        sku: 'SKU-SEM-404',
        recommendedQty: 600,
        targetSupplier: 'Apex Precision Micro'
      }
    ],
    notifications: [
      { id: 'NOTIF-1', title: 'Autonomous Action: PO-2026-9921 generated', time: '10m ago', read: false, type: 'ai' },
      { id: 'NOTIF-2', title: 'Port of Yantian export cleared for ORD-8942', time: '42m ago', read: false, type: 'transit' },
      { id: 'NOTIF-3', title: 'Customs declaration review on ORD-8939 at Frankfurt', time: '2h ago', read: false, type: 'alert' }
    ]
  };

  // --- 2. STATE MANAGER ---
  window.SupplyChainState = {
    get: function (key) {
      try {
        const stored = localStorage.getItem('supplychain_state_' + key);
        if (stored) return JSON.parse(stored);
      } catch (e) {
        console.error('State load error:', e);
      }
      return DEFAULT_STATE[key];
    },
    set: function (key, value) {
      try {
        localStorage.setItem('supplychain_state_' + key, JSON.stringify(value));
        window.dispatchEvent(new CustomEvent('supplychain_state_changed', { detail: { key, value } }));
      } catch (e) {
        console.error('State save error:', e);
      }
    },
    resetToDefaults: function () {
      Object.keys(DEFAULT_STATE).forEach(k => {
        localStorage.setItem('supplychain_state_' + k, JSON.stringify(DEFAULT_STATE[k]));
      });
      window.dispatchEvent(new CustomEvent('supplychain_state_changed', { detail: { key: 'all' } }));
    }
  };

  // Initialize state if empty
  Object.keys(DEFAULT_STATE).forEach(k => {
    if (!localStorage.getItem('supplychain_state_' + k)) {
      localStorage.setItem('supplychain_state_' + k, JSON.stringify(DEFAULT_STATE[k]));
    }
  });

  // --- 3. TOAST NOTIFICATION SYSTEM ---
  window.showToast = function (title, message, type = 'success') {
    let container = document.getElementById('sc-toast-container');
    if (!container) {
      container = document.createElement('div');
      container.id = 'sc-toast-container';
      container.className = 'fixed bottom-6 right-6 z-[9999] flex flex-col gap-3 max-w-md w-full pointer-events-none px-4';
      document.body.appendChild(container);
    }

    const toast = document.createElement('div');
    toast.className = 'pointer-events-auto bg-[#0d1c2d]/95 backdrop-blur-md border border-[#273647] text-[#d4e4fa] p-4 rounded-xl shadow-2xl flex items-start gap-3 transform translate-y-4 opacity-0 transition-all duration-300';
    
    let icon = 'check_circle';
    let iconColor = 'text-[#7bd0ff]';
    if (type === 'error') {
      icon = 'error';
      iconColor = 'text-[#ffb4ab]';
      toast.classList.add('border-[#93000a]');
    } else if (type === 'ai') {
      icon = 'psychology';
      iconColor = 'text-[#ff5c35]';
      toast.classList.add('border-[#ff5c35]/40');
    } else if (type === 'alert') {
      icon = 'warning';
      iconColor = 'text-[#ffb4a3]';
    }

    toast.innerHTML = `
      <span class="material-symbols-outlined ${iconColor} text-2xl shrink-0 mt-0.5" style="font-variation-settings: 'FILL' 1;">${icon}</span>
      <div class="flex-1 min-w-0">
        <h4 class="font-bold text-sm text-white">${title}</h4>
        <p class="text-xs text-[#bec6e0] mt-0.5 leading-relaxed">${message}</p>
      </div>
      <button class="text-[#bec6e0] hover:text-white p-1 rounded transition-colors shrink-0" onclick="this.parentElement.remove()">
        <span class="material-symbols-outlined text-sm">close</span>
      </button>
    `;

    container.appendChild(toast);

    requestAnimationFrame(() => {
      toast.classList.remove('translate-y-4', 'opacity-0');
    });

    setTimeout(() => {
      toast.classList.add('opacity-0', 'translate-y-2');
      setTimeout(() => {
        if (toast && toast.parentNode) toast.parentNode.removeChild(toast);
      }, 300);
    }, 4500);
  };

  // --- 4. ROUTE MAP ---
  const ROUTE_MAP = {
    login: { clean: 'index.html', legacy: ['supplychain_2_login___supplychain_ai.html', 'supplychain_10_login___supplychain_ai.html'] },
    dashboard: { clean: 'dashboard.html', legacy: ['supplychain_4_dashboard___supplychain_ai.html', 'supplychain_7_dashboard___supplychain_ai.html'] },
    orders: { clean: 'orders.html', legacy: ['supplychain_8_orders___supplychain_ai.html'] },
    inventory: { clean: 'inventory.html', legacy: ['supplychain_3_inventory___supplychain_ai.html', 'supplychain_11_inventory___supplychain_ai.html'] },
    suppliers: { clean: 'suppliers.html', legacy: ['supplychain_14_suppliers___supplychain_ai.html', 'supplychain_15_suppliers___supplychain_ai.html'] },
    ai_insights: { clean: 'ai-insights.html', legacy: ['supplychain_13_ai_recommendation___supplychai.html', 'supplychain_16_ai_recommendation___supplychai.html'] },
    restock_approval: { clean: 'restock-approval.html', legacy: ['supplychain_6_restock_approval___supplychain.html', 'supplychain_17_restock_approval___supplychain.html'] },
    payments: { clean: 'payments.html', legacy: ['supplychain_payment_gateway.html'] }
  };

  function getCurrentRouteKey() {
    const path = window.location.pathname.split('/').pop() || 'index.html';
    for (const [key, val] of Object.entries(ROUTE_MAP)) {
      if (val.clean === path || val.legacy.includes(path) || window.location.pathname.endsWith('/' + key)) {
        return key;
      }
    }
    if (path === '' || path === '/') return 'login';
    return 'dashboard';
  }

  // --- 5. WORKFLOW ACTIONS ---
  window.SupplyChainActions = {
    acceptAiRecommendation: function (recId) {
      const recs = window.SupplyChainState.get('aiRecommendations') || [];
      const rec = recs.find(r => r.id === recId) || recs[0] || {
        sku: 'SKU-SEM-404',
        title: 'Expedite Edge TPU Silicon Restock',
        recommendedQty: 600,
        targetSupplier: 'Apex Precision Micro',
        urgency: 'Critical',
        summary: 'APAC trade lane bottleneck detected.',
        projectedSavings: '$4,200,000 Risk Avoidance',
        confidence: '99.4%'
      };

      const approvals = window.SupplyChainState.get('approvals') || [];
      const newApv = {
        id: 'APV-' + Math.floor(100 + Math.random() * 900),
        poNumber: 'PO-2026-' + Math.floor(1000 + Math.random() * 9000),
        sku: rec.sku,
        item: rec.title.replace('Autonomous Restock: ', ''),
        qty: rec.recommendedQty || 600,
        totalCost: '$' + ((rec.recommendedQty || 600) * 1450).toLocaleString(),
        unitPrice: '$1,450.00',
        supplier: rec.targetSupplier || 'Apex Precision Micro',
        urgency: rec.urgency || 'Critical',
        status: 'Pending Authorization',
        reason: rec.summary,
        financialImpact: rec.projectedSavings,
        confidenceScore: rec.confidence,
        quotes: [
          { vendor: (rec.targetSupplier || 'Apex Precision') + ' (Preferred)', price: '$1,450/unit', leadTime: '10 Days', reliability: '99.4%', selected: true },
          { vendor: 'Global Alternate Source', price: '$1,580/unit', leadTime: '16 Days', reliability: '94.2%', selected: false }
        ]
      };

      approvals.unshift(newApv);
      window.SupplyChainState.set('approvals', approvals);

      const notifs = window.SupplyChainState.get('notifications') || [];
      notifs.unshift({
        id: 'NOTIF-' + Date.now(),
        title: `AI Restock Drafted: ${newApv.poNumber} for ${newApv.item}`,
        time: 'Just now',
        read: false,
        type: 'ai'
      });
      window.SupplyChainState.set('notifications', notifs);

      window.showToast('AI Recommendation Converted', `PO ${newApv.poNumber} drafted and submitted to Restock Authorization queue.`, 'ai');
      setTimeout(() => {
        window.location.href = 'restock-approval.html';
      }, 1000);
    },

    approveRestockPo: function (apvId) {
      const approvals = window.SupplyChainState.get('approvals') || [];
      const apvIndex = approvals.findIndex(a => a.id === apvId);
      const apv = apvIndex !== -1 ? approvals[apvIndex] : approvals[0];

      if (apv) {
        if (apvIndex !== -1) {
          approvals.splice(apvIndex, 1);
        } else if (approvals.length > 0) {
          approvals.shift();
        }
        window.SupplyChainState.set('approvals', approvals);

        const orders = window.SupplyChainState.get('orders') || [];
        const newOrder = {
          id: 'ORD-' + Math.floor(9000 + Math.random() * 999),
          item: apv.item || 'Edge TPU AI Semiconductor Modules',
          sku: apv.sku || 'SKU-SEM-404',
          supplier: apv.supplier || 'Apex Precision Micro',
          origin: 'Hsinchu / Shenzhen Hub',
          destination: 'Munich Assembly Facility',
          carrier: 'Express Dedicated Freight (Air Priority)',
          status: 'In Transit',
          statusColor: 'tertiary',
          eta: 'In 5 Business Days',
          progress: 15,
          value: apv.totalCost || '$870,000',
          priority: apv.urgency || 'Critical',
          timeline: [
            { time: 'Just now', title: 'Electronic PO Signed & Transmitted to ERP', desc: `SAP/NetSuite PO ${apv.poNumber || 'PO-2026-9921'} cleared executive threshold.`, done: true },
            { time: 'In 4 hours', title: 'Supplier Automated Production Schedule', desc: 'Supplier ERP confirmed batch allocation.', done: false },
            { time: 'Scheduled', title: 'Air Freight Cargo Handover', desc: 'Pre-manifest filed with customs.', done: false }
          ]
        };
        orders.unshift(newOrder);
        window.SupplyChainState.set('orders', orders);

        const inventory = window.SupplyChainState.get('inventory') || [];
        const invItem = inventory.find(i => i.sku === apv.sku);
        if (invItem) {
          invItem.incoming = (invItem.incoming || 0) + (apv.qty || 600);
          invItem.status = 'Incoming Replenishment';
          invItem.statusColor = 'tertiary';
          window.SupplyChainState.set('inventory', inventory);
        }

        const kpis = window.SupplyChainState.get('kpi') || {};
        kpis.todayOrders = (kpis.todayOrders || 1248) + 1;
        window.SupplyChainState.set('kpi', kpis);

        window.showToast('Purchase Order Authorized', `PO ${apv.poNumber || 'PO-2026-9921'} (${apv.totalCost || '$870,000'}) successfully signed & dispatched.`, 'success');
      }

      if (window.renderApprovalsPage) {
        window.renderApprovalsPage();
      }
    },

    rejectRestockPo: function (apvId) {
      let approvals = window.SupplyChainState.get('approvals') || [];
      const apv = approvals.find(a => a.id === apvId) || approvals[0];
      approvals = approvals.filter(a => a.id !== (apv ? apv.id : apvId));
      window.SupplyChainState.set('approvals', approvals);

      window.showToast('Order Rejected', `PO ${apv ? apv.poNumber : apvId} has been archived.`, 'alert');
      if (window.renderApprovalsPage) {
        window.renderApprovalsPage();
      }
    },

    createNewOrder: function (orderData) {
      const orders = window.SupplyChainState.get('orders') || [];
      const newOrder = {
        id: 'ORD-' + Math.floor(9000 + Math.random() * 999),
        item: orderData.item || 'Custom Industrial SKU',
        sku: orderData.sku || 'SKU-GEN-101',
        supplier: orderData.supplier || 'Shenzhen TechCorp',
        origin: orderData.origin || 'Shenzhen, CN',
        destination: orderData.destination || 'Chicago Hub (ORD-3)',
        carrier: orderData.carrier || 'DHL Global Express',
        status: 'In Transit',
        statusColor: 'tertiary',
        eta: orderData.eta || 'Oct 29, 2026',
        progress: 10,
        value: orderData.value || '$120,000',
        priority: orderData.priority || 'High',
        timeline: [
          { time: 'Just now', title: 'Order Dispatched to Supplier', desc: 'Order initiated via Global Portal', done: true },
          { time: 'Tomorrow 08:00', title: 'Origin Warehouse Packaging', desc: 'Awaiting container consolidation', done: false },
          { time: orderData.eta || 'Oct 29', title: 'Destination Delivery', desc: 'Delivery to dock', done: false }
        ]
      };

      orders.unshift(newOrder);
      window.SupplyChainState.set('orders', orders);

      const kpi = window.SupplyChainState.get('kpi') || {};
      kpi.todayOrders = (kpi.todayOrders || 1248) + 1;
      window.SupplyChainState.set('kpi', kpi);

      window.showToast('New Order Created', `Order ${newOrder.id} dispatched to ${newOrder.supplier}.`, 'success');

      if (window.renderOrdersPage) {
        window.renderOrdersPage();
      }
    },

    restockSku: function (skuCode) {
      const inv = window.SupplyChainState.get('inventory') || [];
      const item = inv.find(i => i.sku === skuCode) || {
        sku: skuCode,
        name: 'Industrial SKU Replenishment',
        category: 'Components',
        unitCost: '$250.00',
        warehouse: 'Central Warehouse'
      };

      const approvals = window.SupplyChainState.get('approvals') || [];
      const newApv = {
        id: 'APV-' + Math.floor(100 + Math.random() * 900),
        poNumber: 'PO-2026-' + Math.floor(1000 + Math.random() * 9000),
        sku: item.sku,
        item: item.name,
        qty: 1000,
        totalCost: '$' + (1000 * parseFloat(String(item.unitCost).replace(/[^0-9.]/g, '') || 250)).toLocaleString(),
        unitPrice: item.unitCost,
        supplier: 'Shenzhen TechCorp',
        urgency: item.status === 'Critical Low' ? 'Critical' : 'High',
        status: 'Pending Authorization',
        reason: `Manual restock request triggered for ${item.name} (${item.warehouse})`,
        financialImpact: 'Maintains safety buffer levels',
        confidenceScore: '98.5%',
        quotes: [
          { vendor: 'Shenzhen TechCorp (Preferred)', price: item.unitCost, leadTime: '10 Days', reliability: '99.4%', selected: true }
        ]
      };

      approvals.unshift(newApv);
      window.SupplyChainState.set('approvals', approvals);

      window.showToast('Restock Order Drafted', `PO ${newApv.poNumber} created for ${item.name}. Routing to Restock Approval.`, 'success');
      setTimeout(() => {
        window.location.href = 'restock-approval.html';
      }, 1000);
    }
  };

  // --- 6. UNIFIED UI INJECTION & EVENT WIRING ---
  function initUnifiedUI() {
    const currentRoute = getCurrentRouteKey();
    if (currentRoute === 'login' || window.location.pathname.endsWith('index.html') || window.location.pathname === '/') {
      wireLoginPage();
      return;
    }

    injectGlobalModals();
    wireNavigation(currentRoute);
    wireTopBar();

    if (currentRoute === 'orders' || window.location.pathname.includes('orders')) {
      initOrdersPage();
    } else if (currentRoute === 'inventory' || window.location.pathname.includes('inventory')) {
      initInventoryPage();
    } else if (currentRoute === 'suppliers' || window.location.pathname.includes('suppliers')) {
      initSuppliersPage();
    } else if (currentRoute === 'ai_insights' || window.location.pathname.includes('ai_recommendation') || window.location.pathname.includes('ai-insights')) {
      initAiInsightsPage();
    } else if (currentRoute === 'restock_approval' || window.location.pathname.includes('restock_approval') || window.location.pathname.includes('restock-approval')) {
      initRestockApprovalPage();
    } else if (currentRoute === 'dashboard' || window.location.pathname.includes('dashboard')) {
      initDashboardPage();
    }
  }

  // --- LOGIN PAGE WIRE & MULTI-TENANT AUTH ENGINE ---
  window.SupplyChainAuth = {
    selectedOrg: null,
    organizations: [],

    initAuthPage: function () {
      const searchInput = document.getElementById('org-search-input');
      const resultsList = document.getElementById('org-results-list');
      const noResults = document.getElementById('org-no-results');
      const spinner = document.getElementById('searching-spinner');
      const clearBtn = document.getElementById('btn-clear-search');
      const continueBtn = document.getElementById('btn-continue-to-signin');
      const changeOrgInlineBtn = document.getElementById('btn-change-org-inline');
      const backToOrgsBtn = document.getElementById('btn-back-to-orgs');
      const loginForm = document.getElementById('form-auth-login');
      const ssoBtn = document.getElementById('btn-sso-sim');

      if (!searchInput && !loginForm) return;

      let debounceTimer = null;

      // Initial load of registered organizations
      window.SupplyChainAuth.fetchOrganizations('');

      // Search input debounced typing
      if (searchInput) {
        searchInput.addEventListener('input', function (e) {
          const query = e.target.value;
          if (clearBtn) clearBtn.classList.toggle('hidden', !query);
          if (spinner) spinner.classList.remove('hidden');

          clearTimeout(debounceTimer);
          debounceTimer = setTimeout(() => {
            window.SupplyChainAuth.fetchOrganizations(query);
          }, 250);
        });

        if (clearBtn) {
          clearBtn.addEventListener('click', function () {
            searchInput.value = '';
            clearBtn.classList.add('hidden');
            window.SupplyChainAuth.fetchOrganizations('');
          });
        }
      }

      // Step navigation: Continue to Sign In
      if (continueBtn) {
        continueBtn.addEventListener('click', function () {
          if (!window.SupplyChainAuth.selectedOrg) return;
          window.SupplyChainAuth.showSignInStep();
        });
      }

      // Step navigation: Back to Org Selection
      if (backToOrgsBtn) {
        backToOrgsBtn.addEventListener('click', function () {
          window.SupplyChainAuth.showOrgSelectionStep();
        });
      }

      if (changeOrgInlineBtn) {
        changeOrgInlineBtn.addEventListener('click', function () {
          window.SupplyChainAuth.selectedOrg = null;
          const card = document.getElementById('selected-org-card');
          if (card) card.classList.add('hidden');
          if (continueBtn) continueBtn.disabled = true;
          if (searchInput) {
            searchInput.value = '';
            searchInput.focus();
            window.SupplyChainAuth.fetchOrganizations('');
          }
        });
      }

      // Form login submission
      if (loginForm) {
        loginForm.addEventListener('submit', function (e) {
          e.preventDefault();
          window.SupplyChainAuth.performLogin();
        });
      }

      // Simulated SSO handler
      if (ssoBtn) {
        ssoBtn.addEventListener('click', function () {
          window.SupplyChainAuth.performSsoSimulation();
        });
      }
    },

    fetchOrganizations: function (query) {
      const resultsList = document.getElementById('org-results-list');
      const noResults = document.getElementById('org-no-results');
      const spinner = document.getElementById('searching-spinner');
      const countLabel = document.getElementById('results-count-label');

      fetch(`/api/organizations/search?q=${encodeURIComponent(query || '')}`)
        .then(res => res.json())
        .then(data => {
          if (spinner) spinner.classList.add('hidden');
          window.SupplyChainAuth.organizations = data.organizations || [];

          if (countLabel) {
            countLabel.textContent = query ? `RESULTS FOR "${query.toUpperCase()}" (${data.total})` : `REGISTERED ENTERPRISES (${data.total})`;
          }

          if (resultsList) {
            if (data.organizations.length === 0) {
              resultsList.innerHTML = '';
              if (noResults) noResults.classList.remove('hidden');
            } else {
              if (noResults) noResults.classList.add('hidden');
              resultsList.innerHTML = data.organizations.map(org => `
                <div onclick="window.SupplyChainAuth.selectOrganizationById('${org.id}')" class="p-3 rounded-xl bg-[#1c2b3c]/70 hover:bg-[#1c2b3c] border ${window.SupplyChainAuth.selectedOrg && window.SupplyChainAuth.selectedOrg.id === org.id ? 'border-[#ff5c35] bg-[#1c2b3c]' : 'border-[#273647]/60 hover:border-[#ffb4a3]/40'} cursor-pointer transition-all flex items-center justify-between group">
                  <div class="flex items-center gap-3 min-w-0">
                    <div class="w-9 h-9 rounded-lg bg-[#273647] border border-[#273647] flex items-center justify-center font-bold text-white text-xs shrink-0 group-hover:border-[#ff5c35]/50">
                      ${org.name.substring(0, 2).toUpperCase()}
                    </div>
                    <div class="min-w-0">
                      <div class="flex items-center gap-2">
                        <span class="font-bold text-white text-sm truncate">${org.name}</span>
                        <span class="text-[10px] font-mono bg-[#009ed5]/20 text-[#7bd0ff] px-1.5 py-0.2 rounded border border-[#009ed5]/30 shrink-0">${org.country}</span>
                      </div>
                      <div class="flex items-center gap-2 text-xs font-mono text-[#bec6e0] truncate">
                        <span>${org.domain}</span>
                        <span>•</span>
                        <span class="text-[#bec6e0]/70 truncate">${org.industry}</span>
                      </div>
                    </div>
                  </div>
                  <span class="material-symbols-outlined text-[#bec6e0] group-hover:text-[#ff5c35] text-lg shrink-0 ml-2 transition-colors">
                    ${window.SupplyChainAuth.selectedOrg && window.SupplyChainAuth.selectedOrg.id === org.id ? 'check_circle' : 'chevron_right'}
                  </span>
                </div>
              `).join('');
            }
          }
        })
        .catch(err => {
          if (spinner) spinner.classList.add('hidden');
          console.error('Org search error:', err);
        });
    },

    selectOrganizationById: function (orgId) {
      const org = window.SupplyChainAuth.organizations.find(o => o.id === orgId) || {
        id: orgId,
        name: orgId === 'org_tata_motors' ? 'Tata Motors' : (orgId === 'org_reliance' ? 'Reliance Industries' : (orgId === 'org_infosys' ? 'Infosys' : 'Nova Manufacturing')),
        domain: orgId === 'org_tata_motors' ? 'tatamotors.com' : (orgId === 'org_reliance' ? 'ril.com' : (orgId === 'org_infosys' ? 'infosys.com' : 'novamfg.com')),
        industry: 'Enterprise Operations',
        country: 'Global'
      };
      window.SupplyChainAuth.selectOrganization(org);
    },

    selectOrganization: function (org) {
      window.SupplyChainAuth.selectedOrg = org;
      localStorage.setItem('supplychain_selected_org', JSON.stringify(org));

      const card = document.getElementById('selected-org-card');
      const nameEl = document.getElementById('selected-org-name');
      const domainEl = document.getElementById('selected-org-domain');
      const continueBtn = document.getElementById('btn-continue-to-signin');

      if (card && nameEl && domainEl) {
        nameEl.textContent = org.name;
        domainEl.textContent = `${org.domain} • ${org.industry}`;
        card.classList.remove('hidden');
      }

      if (continueBtn) {
        continueBtn.disabled = false;
      }

      // Update Step 1 active card highlight in list
      const resultsList = document.getElementById('org-results-list');
      if (resultsList) {
        const items = resultsList.querySelectorAll('div');
        // re-render to show checkmark
        window.SupplyChainAuth.fetchOrganizations(document.getElementById('org-search-input')?.value || '');
      }
    },

    showSignInStep: function () {
      const org = window.SupplyChainAuth.selectedOrg;
      if (!org) return;

      const step1 = document.getElementById('step-org-selection');
      const step2 = document.getElementById('step-signin');
      const titleEl = document.getElementById('portal-title');
      const subTitleEl = document.getElementById('portal-subtitle');
      const headerOrgName = document.getElementById('signin-org-name-header');
      const headerOrgDomain = document.getElementById('signin-org-domain-header');
      const emailInput = document.getElementById('auth-email');
      const quickHint = document.getElementById('tenant-quickfill-hint');
      const errorBanner = document.getElementById('auth-error-banner');

      if (errorBanner) errorBanner.classList.add('hidden');

      if (step1 && step2) {
        step1.classList.add('hidden');
        step2.classList.remove('hidden');
      }

      if (titleEl) titleEl.textContent = `Sign in to ${org.name}`;
      if (subTitleEl) subTitleEl.textContent = `Enterprise Tenant Gateway (${org.domain})`;

      if (headerOrgName) headerOrgName.textContent = `Sign in to ${org.name}`;
      if (headerOrgDomain) headerOrgDomain.textContent = `${org.domain} • ${org.industry}`;

      // Default demo emails per tenant
      let defaultEmail = `admin@${org.domain}`;
      let demoUser = 'Enterprise Admin';
      if (org.id === 'org_tata_motors') {
        defaultEmail = 'rajesh.kumar@tatamotors.com';
        demoUser = 'Rajesh Kumar (VP EV Logistics)';
      } else if (org.id === 'org_reliance') {
        defaultEmail = 'priya.sharma@ril.com';
        demoUser = 'Priya Sharma (CPO)';
      } else if (org.id === 'org_infosys') {
        defaultEmail = 'rohit.mehta@infosys.com';
        demoUser = 'Rohit Mehta (Infrastructure Director)';
      } else if (org.id === 'org_wipro') {
        defaultEmail = 'ananya.deshmukh@wipro.com';
        demoUser = 'Ananya Deshmukh';
      } else if (org.id === 'org_nova_mfg') {
        defaultEmail = 'alex.vance@novamfg.com';
        demoUser = 'Alexander Vance (VP Logistics)';
      }

      if (emailInput) {
        emailInput.value = defaultEmail;
        emailInput.focus();
      }

      if (quickHint) {
        quickHint.innerHTML = `Demo Account: <strong class="text-white">${demoUser}</strong> (<span class="text-[#7bd0ff] cursor-pointer hover:underline" onclick="document.getElementById('auth-email').value='${defaultEmail}'">${defaultEmail}</span>)`;
      }
    },

    showOrgSelectionStep: function () {
      const step1 = document.getElementById('step-org-selection');
      const step2 = document.getElementById('step-signin');
      const titleEl = document.getElementById('portal-title');
      const subTitleEl = document.getElementById('portal-subtitle');
      const errorBanner = document.getElementById('auth-error-banner');

      if (errorBanner) errorBanner.classList.add('hidden');

      if (step1 && step2) {
        step2.classList.add('hidden');
        step1.classList.remove('hidden');
      }

      if (titleEl) titleEl.textContent = 'Welcome to SupplyChain.AI';
      if (subTitleEl) subTitleEl.textContent = 'Select your organization to continue';
    },

    performLogin: function () {
      const org = window.SupplyChainAuth.selectedOrg;
      const emailInput = document.getElementById('auth-email');
      const passwordInput = document.getElementById('auth-password');
      const errorBanner = document.getElementById('auth-error-banner');
      const errorText = document.getElementById('auth-error-text');
      const spinner = document.getElementById('btn-login-spinner');
      const btnText = document.getElementById('btn-login-text');
      const submitBtn = document.getElementById('btn-submit-login');

      if (!org) {
        window.SupplyChainAuth.showOrgSelectionStep();
        return;
      }

      const email = emailInput ? emailInput.value.trim() : '';
      const password = passwordInput ? passwordInput.value.trim() : '';

      if (!email) {
        if (errorBanner && errorText) {
          errorText.textContent = 'Please enter your corporate email address.';
          errorBanner.classList.remove('hidden');
        }
        return;
      }

      if (errorBanner) errorBanner.classList.add('hidden');
      if (spinner) spinner.classList.remove('hidden');
      if (btnText) btnText.textContent = 'Authenticating...';
      if (submitBtn) submitBtn.disabled = true;

      fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          organization_id: org.id,
          email: email,
          password: password,
          auth_type: 'password'
        })
      })
      .then(async res => {
        const data = await res.json();
        if (!res.ok) {
          throw new Error(data.detail || 'Authentication failed. Please check your credentials.');
        }
        return data;
      })
      .then(userData => {
        // Successful Multi-Tenant Login
        if (spinner) spinner.classList.add('hidden');
        if (btnText) btnText.textContent = 'Access Granted';

        localStorage.setItem('supplychain_session_token', userData.token);
        localStorage.setItem('supplychain_current_org_id', org.id);
        localStorage.setItem('supplychain_current_org', JSON.stringify(userData.organization || org));
        
        const userState = {
          id: userData.id,
          name: userData.name,
          email: userData.email,
          role: userData.role,
          avatar: userData.avatar,
          organization_id: org.id,
          organization_name: org.name,
          authenticated: true
        };
        localStorage.setItem('supplychain_state_user', JSON.stringify(userState));

        window.showToast(
          'Tenant Authentication Successful',
          `Welcome, ${userData.name}! Connected to ${org.name} Command Center.`,
          'success'
        );

        setTimeout(() => {
          window.location.href = 'dashboard.html';
        }, 600);
      })
      .catch(err => {
        if (spinner) spinner.classList.add('hidden');
        if (btnText) btnText.textContent = 'Sign In';
        if (submitBtn) submitBtn.disabled = false;

        if (errorBanner && errorText) {
          errorText.textContent = err.message || 'Access Denied: Could not authenticate user for this organization.';
          errorBanner.classList.remove('hidden');
        }

        window.showToast('Access Denied', err.message || 'Tenant authentication failed', 'error');
      });
    },

    performSsoSimulation: function () {
      const org = window.SupplyChainAuth.selectedOrg;
      if (!org) return;

      window.showToast('Enterprise SSO (Simulation)', `Authenticating via ${org.domain} SAML/OAuth2 Identity Provider...`, 'ai');
      
      const emailInput = document.getElementById('auth-email');
      const email = emailInput ? emailInput.value : `sso.user@${org.domain}`;

      setTimeout(() => {
        window.SupplyChainAuth.performLogin();
      }, 700);
    },

    logout: function () {
      localStorage.removeItem('supplychain_session_token');
      localStorage.removeItem('supplychain_current_org_id');
      window.location.href = 'index.html';
    }
  };

  function wireLoginPage() {
    window.SupplyChainAuth.initAuthPage();
  }

  // --- GLOBAL MODALS INJECTION ---
  function injectGlobalModals() {
    if (document.getElementById('sc-global-modals')) return;

    const modalWrapper = document.createElement('div');
    modalWrapper.id = 'sc-global-modals';
    modalWrapper.innerHTML = `
      <!-- 1. NEW ORDER MODAL -->
      <div id="modal-new-order" class="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm hidden items-center justify-center p-4">
        <div class="bg-[#0d1c2d] border border-[#273647] text-[#d4e4fa] w-full max-w-xl rounded-2xl shadow-2xl overflow-hidden">
          <div class="px-6 py-4 border-b border-[#273647] flex justify-between items-center bg-[#051424]">
            <div class="flex items-center gap-3">
              <div class="w-8 h-8 rounded-lg bg-[#ff5c35] text-[#5a0e00] flex items-center justify-center font-bold">
                <span class="material-symbols-outlined text-sm">add_shopping_cart</span>
              </div>
              <h3 class="font-bold text-lg text-white">Create Freight & Procurement Order</h3>
            </div>
            <button onclick="document.getElementById('modal-new-order').classList.replace('flex','hidden')" class="text-[#bec6e0] hover:text-white p-1 rounded-lg">
              <span class="material-symbols-outlined">close</span>
            </button>
          </div>
          
          <form id="form-new-order" class="p-6 space-y-4">
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label class="block text-xs font-mono text-[#bec6e0] uppercase mb-1">Select Supplier</label>
                <select id="new-order-supplier" class="w-full bg-[#1c2b3c] border border-[#273647] text-white rounded-lg px-3 py-2 text-sm focus:border-[#ff5c35] focus:outline-none">
                  <option value="Shenzhen TechCorp">Shenzhen TechCorp (CN)</option>
                  <option value="Nordic Packaging Solutions">Nordic Packaging Solutions (NO)</option>
                  <option value="Apex Precision Micro">Apex Precision Micro (TW)</option>
                  <option value="Katanga Cobalt Refineries">Katanga Cobalt Refineries (CD)</option>
                  <option value="Nippon Carbon Advanced">Nippon Carbon Advanced (JP)</option>
                </select>
              </div>
              <div>
                <label class="block text-xs font-mono text-[#bec6e0] uppercase mb-1">Target SKU / Item</label>
                <select id="new-order-sku" class="w-full bg-[#1c2b3c] border border-[#273647] text-white rounded-lg px-3 py-2 text-sm focus:border-[#ff5c35] focus:outline-none">
                  <option value="SKU-BAT-884">Lithium-ion Battery Pack (500 kWh)</option>
                  <option value="SKU-SEM-404">Edge TPU AI Semiconductor Modules</option>
                  <option value="SKU-RAW-772">Industrial Grade Cobalt Wire (Grade 5)</option>
                  <option value="SKU-MAT-102">Bio-Polymer Heavy Shipping Pallets</option>
                  <option value="SKU-AER-919">Thermal Ceramic Heat Shields (2000C)</option>
                  <option value="SKU-ELE-301">Gallium Nitride Power Inverters 400V</option>
                </select>
              </div>
            </div>

            <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label class="block text-xs font-mono text-[#bec6e0] uppercase mb-1">Quantity (Units)</label>
                <input id="new-order-qty" type="number" value="500" min="1" class="w-full bg-[#1c2b3c] border border-[#273647] text-white rounded-lg px-3 py-2 text-sm focus:border-[#ff5c35] focus:outline-none"/>
              </div>
              <div>
                <label class="block text-xs font-mono text-[#bec6e0] uppercase mb-1">Destination DC</label>
                <select id="new-order-dest" class="w-full bg-[#1c2b3c] border border-[#273647] text-white rounded-lg px-3 py-2 text-sm focus:border-[#ff5c35] focus:outline-none">
                  <option value="Chicago Hub (ORD-3)">Chicago Hub (ORD-3)</option>
                  <option value="Munich Assembly Facility">Munich Assembly Facility</option>
                  <option value="Austin GigaFactory">Austin GigaFactory</option>
                  <option value="Rotterdam Europort">Rotterdam Europort</option>
                  <option value="Tokyo East Hub">Tokyo East Hub</option>
                </select>
              </div>
              <div>
                <label class="block text-xs font-mono text-[#bec6e0] uppercase mb-1">Priority Freight</label>
                <select id="new-order-priority" class="w-full bg-[#1c2b3c] border border-[#273647] text-white rounded-lg px-3 py-2 text-sm focus:border-[#ff5c35] focus:outline-none">
                  <option value="High">Express Air (High Priority)</option>
                  <option value="Medium">Standard Ocean / Rail</option>
                  <option value="Critical">Critical Dedicated Convoy</option>
                </select>
              </div>
            </div>

            <div class="p-3 bg-[#051424] border border-[#273647] rounded-xl flex items-center justify-between text-xs">
              <span class="text-[#bec6e0]">Estimated Total Cost:</span>
              <span id="new-order-est-cost" class="font-bold font-mono text-base text-[#7bd0ff]">$122,500</span>
            </div>

            <div class="pt-4 flex items-center justify-end gap-3 border-t border-[#273647]">
              <button type="button" onclick="document.getElementById('modal-new-order').classList.replace('flex','hidden')" class="px-4 py-2 rounded-lg text-[#bec6e0] hover:bg-[#1c2b3c] text-sm">Cancel</button>
              <button type="submit" class="px-5 py-2.5 rounded-lg bg-[#ff5c35] text-[#5a0e00] font-bold text-sm hover:bg-[#ffb4a3] transition-colors flex items-center gap-2">
                <span class="material-symbols-outlined text-sm">rocket_launch</span>
                <span>Authorize & Dispatch Order</span>
              </button>
            </div>
          </form>
        </div>
      </div>

      <!-- 2. AI COPILOT DRAWER -->
      <div id="drawer-ai-copilot" class="fixed inset-y-0 right-0 z-50 w-full max-w-md bg-[#051424] border-l border-[#273647] shadow-2xl transform translate-x-full transition-transform duration-300 flex flex-col">
        <div class="p-4 border-b border-[#273647] bg-[#0d1c2d] flex justify-between items-center">
          <div class="flex items-center gap-3">
            <div class="w-8 h-8 rounded-lg bg-[#ff5c35] flex items-center justify-center text-[#5a0e00] font-bold shadow-[0_0_12px_rgba(255,92,53,0.4)]">
              <span class="material-symbols-outlined text-sm">psychology</span>
            </div>
            <div>
              <h3 class="font-bold text-sm text-white">SupplyChain AI Copilot</h3>
              <p class="text-[10px] text-[#7bd0ff] font-mono">Gemini 3.1 Orchestration Model</p>
            </div>
          </div>
          <button onclick="document.getElementById('drawer-ai-copilot').classList.add('translate-x-full')" class="text-[#bec6e0] hover:text-white p-1 rounded-lg">
            <span class="material-symbols-outlined">close</span>
          </button>
        </div>

        <div id="copilot-chat-messages" class="flex-1 overflow-y-auto p-4 space-y-4 text-xs">
          <div class="flex items-start gap-2.5">
            <div class="w-6 h-6 rounded bg-[#ff5c35] text-[#5a0e00] flex items-center justify-center font-bold shrink-0 text-[10px]">AI</div>
            <div class="bg-[#122131] border border-[#273647] p-3 rounded-xl rounded-tl-none text-[#d4e4fa] leading-relaxed">
              Hello Alexander. I am monitoring 48 active international trade lanes, 6 warehouse nodes, and real-time customs tariffs. How can I assist your supply chain today?
            </div>
          </div>

          <div class="p-2.5 bg-[#0d1c2d] border border-[#273647]/60 rounded-lg space-y-1.5">
            <span class="text-[10px] font-mono text-[#bec6e0] uppercase">Suggested Inquiries:</span>
            <button onclick="window.askCopilotPrompt('Analyze stockout risks across European assembly nodes for next 30 days.')" class="w-full text-left p-1.5 rounded bg-[#1c2b3c] hover:bg-[#273647] text-[#7bd0ff] text-[11px] transition-colors flex items-center justify-between">
              <span>Evaluate European Stockout Risks</span>
              <span class="material-symbols-outlined text-xs">chevron_right</span>
            </button>
            <button onclick="window.askCopilotPrompt('Simulate a 15% freight delay at Port of Yantian due to typhoon season.')" class="w-full text-left p-1.5 rounded bg-[#1c2b3c] hover:bg-[#273647] text-[#7bd0ff] text-[11px] transition-colors flex items-center justify-between">
              <span>Simulate Yantian Port Disruption</span>
              <span class="material-symbols-outlined text-xs">chevron_right</span>
            </button>
            <button onclick="window.askCopilotPrompt('Which suppliers have maintained 99%+ OTIF for 12+ months?')" class="w-full text-left p-1.5 rounded bg-[#1c2b3c] hover:bg-[#273647] text-[#7bd0ff] text-[11px] transition-colors flex items-center justify-between">
              <span>Recommend Top Tier-1 Partners</span>
              <span class="material-symbols-outlined text-xs">chevron_right</span>
            </button>
          </div>
        </div>

        <form id="copilot-chat-form" class="p-3 border-t border-[#273647] bg-[#0d1c2d] flex items-center gap-2">
          <input id="copilot-input" type="text" placeholder="Ask SupplyChain AI anything..." class="flex-1 bg-[#1c2b3c] border border-[#273647] text-white text-xs rounded-lg px-3 py-2 focus:outline-none focus:border-[#ff5c35]"/>
          <button type="submit" class="bg-[#ff5c35] text-[#5a0e00] p-2 rounded-lg hover:bg-[#ffb4a3] transition-colors">
            <span class="material-symbols-outlined text-sm">send</span>
          </button>
        </form>
      </div>

      <!-- 3. NOTIFICATIONS DRAWER -->
      <div id="drawer-notifications" class="fixed inset-y-0 right-0 z-50 w-full max-w-sm bg-[#051424] border-l border-[#273647] shadow-2xl transform translate-x-full transition-transform duration-300 flex flex-col">
        <div class="p-4 border-b border-[#273647] bg-[#0d1c2d] flex justify-between items-center">
          <div class="flex items-center gap-2">
            <span class="material-symbols-outlined text-[#ff5c35]">notifications</span>
            <h3 class="font-bold text-sm text-white">Telemetry Notifications</h3>
          </div>
          <div class="flex items-center gap-2">
            <button onclick="window.markAllNotificationsRead()" class="text-xs text-[#7bd0ff] hover:underline">Mark all read</button>
            <button onclick="document.getElementById('drawer-notifications').classList.add('translate-x-full')" class="text-[#bec6e0] hover:text-white p-1 rounded-lg">
              <span class="material-symbols-outlined">close</span>
            </button>
          </div>
        </div>
        <div id="notifs-list" class="flex-1 overflow-y-auto p-4 space-y-3"></div>
      </div>

      <!-- 4. FLOATING AI COPILOT BUTTON -->
      <button onclick="document.getElementById('drawer-ai-copilot').classList.toggle('translate-x-full')" class="fixed bottom-6 left-6 z-40 bg-[#ff5c35] text-[#5a0e00] p-3 rounded-full shadow-[0_0_20px_rgba(255,92,53,0.5)] hover:scale-105 active:scale-95 transition-all flex items-center gap-2 font-bold text-xs group" title="Open AI Copilot">
        <span class="material-symbols-outlined text-xl group-hover:rotate-12 transition-transform">psychology</span>
        <span class="hidden sm:inline pr-1">AI Copilot</span>
      </button>
    `;

    document.body.appendChild(modalWrapper);

    const newOrderForm = document.getElementById('form-new-order');
    if (newOrderForm) {
      newOrderForm.addEventListener('submit', function (e) {
        e.preventDefault();
        const supplier = document.getElementById('new-order-supplier').value;
        const skuSelect = document.getElementById('new-order-sku');
        const sku = skuSelect.value;
        const item = skuSelect.options[skuSelect.selectedIndex].text;
        const qty = parseInt(document.getElementById('new-order-qty').value || 500, 10);
        const destination = document.getElementById('new-order-dest').value;
        const priority = document.getElementById('new-order-priority').value;

        window.SupplyChainActions.createNewOrder({
          supplier, sku, item, qty, destination, priority,
          value: '$' + (qty * 245).toLocaleString()
        });

        document.getElementById('modal-new-order').classList.replace('flex', 'hidden');
      });
    }

    const qtyInput = document.getElementById('new-order-qty');
    if (qtyInput) {
      qtyInput.addEventListener('input', () => {
        const val = parseInt(qtyInput.value || 0, 10);
        document.getElementById('new-order-est-cost').textContent = '$' + (val * 245).toLocaleString();
      });
    }

    const copilotForm = document.getElementById('copilot-chat-form');
    if (copilotForm) {
      copilotForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const input = document.getElementById('copilot-input');
        if (!input.value.trim()) return;
        window.askCopilotPrompt(input.value.trim());
        input.value = '';
      });
    }
  }

  // --- COPILOT PROMPT HANDLER ---
  window.askCopilotPrompt = function (promptText) {
    const messages = document.getElementById('copilot-chat-messages');
    if (!messages) return;

    document.getElementById('drawer-ai-copilot').classList.remove('translate-x-full');

    const userMsg = document.createElement('div');
    userMsg.className = 'flex items-start gap-2.5 justify-end';
    userMsg.innerHTML = `
      <div class="bg-[#273647] p-3 rounded-xl rounded-tr-none text-white max-w-[85%]">
        ${promptText}
      </div>
      <div class="w-6 h-6 rounded bg-[#7bd0ff] text-[#003043] flex items-center justify-center font-bold shrink-0 text-[10px]">ME</div>
    `;
    messages.appendChild(userMsg);
    messages.scrollTop = messages.scrollHeight;

    const typing = document.createElement('div');
    typing.className = 'flex items-start gap-2.5 text-xs text-[#bec6e0] italic';
    typing.id = 'copilot-typing';
    typing.innerHTML = `
      <div class="w-6 h-6 rounded bg-[#ff5c35] text-[#5a0e00] flex items-center justify-center font-bold shrink-0 text-[10px]">AI</div>
      <div class="bg-[#122131] border border-[#273647] p-3 rounded-xl rounded-tl-none flex items-center gap-2">
        <span class="material-symbols-outlined text-sm animate-spin">sync</span>
        <span>Synthesizing multi-modal telemetry & Gemini predictive reasoning...</span>
      </div>
    `;
    messages.appendChild(typing);
    messages.scrollTop = messages.scrollHeight;

    setTimeout(() => {
      typing.remove();
      let responseHtml = '';

      if (promptText.toLowerCase().includes('stockout') || promptText.toLowerCase().includes('europe') || promptText.toLowerCase().includes('risk')) {
        responseHtml = `
          <strong>Autonomous Risk Assessment:</strong><br/>
          • <strong>Munich Facility (Critical Risk):</strong> Edge TPU Silicon inventory is at 180 units (Safety Buffer: 350 units). Consumption rate is 20 units/day.<br/>
          • <strong>Forecast:</strong> Stockout projected in <strong>9 days</strong> unless PO-2026-9921 is authorized.<br/>
          • <strong>Recommendation:</strong> <a href="restock-approval.html" class="text-[#ff5c35] underline font-bold">Approve PO-2026-9921 ($870,000)</a> to avoid an estimated $4.2M line-down downtime penalty.
        `;
      } else if (promptText.toLowerCase().includes('yantian') || promptText.toLowerCase().includes('delay') || promptText.toLowerCase().includes('typhoon')) {
        responseHtml = `
          <strong>Port Congestion Simulation:</strong><br/>
          • Simulating +4.5 days average dwell time at Yantian.<br/>
          • Impact: ORD-8942 (500 kWh Batteries) ETA shifts to Oct 28.<br/>
          • <strong>Autonomous Countermeasure:</strong> Pre-clear US Customs entry manifest via Long Beach green lane to shave 36 hours from landside intermodal transfer.
        `;
      } else if (promptText.toLowerCase().includes('supplier') || promptText.toLowerCase().includes('otif')) {
        responseHtml = `
          <strong>Tier-1 Supplier Scorecard Evaluation:</strong><br/>
          1. <strong>Nippon Carbon Advanced:</strong> 99.8% OTIF, 0.001% defect rate.<br/>
          2. <strong>Shenzhen TechCorp:</strong> 99.4% OTIF, 0.012% defect rate.<br/>
          3. <strong>Nordic Packaging:</strong> 98.1% OTIF, 0.005% defect rate.<br/>
          All 3 vendors qualify for 2027 Autonomous Fast-Track Contract Renewals.
        `;
      } else {
        responseHtml = `
          <strong>Analysis for "${promptText}":</strong><br/>
          Our predictive intelligence engine indicates balanced logistics throughput across NA and APAC corridors. Current global OTIF is running at <strong>98.2%</strong>. Would you like me to generate a restock draft or optimize freight allocations?
        `;
      }

      const aiMsg = document.createElement('div');
      aiMsg.className = 'flex items-start gap-2.5';
      aiMsg.innerHTML = `
        <div class="w-6 h-6 rounded bg-[#ff5c35] text-[#5a0e00] flex items-center justify-center font-bold shrink-0 text-[10px]">AI</div>
        <div class="bg-[#122131] border border-[#273647] p-3 rounded-xl rounded-tl-none text-[#d4e4fa] leading-relaxed max-w-[85%]">
          ${responseHtml}
        </div>
      `;
      messages.appendChild(aiMsg);
      messages.scrollTop = messages.scrollHeight;
    }, 700);
  };

  // --- WIRE NAVIGATION ---
  function wireNavigation(activeRoute) {
    const navs = document.querySelectorAll('nav');
    const pendingApvs = (window.SupplyChainState.get('approvals') || []).length;

    navs.forEach(nav => {
      const links = nav.querySelectorAll('a');
      links.forEach(link => {
        const text = link.textContent.trim().toLowerCase();
        const icon = link.querySelector('.material-symbols-outlined') ? link.querySelector('.material-symbols-outlined').textContent.trim() : '';

        let targetHref = '';
        let routeKey = '';

        if (text.includes('dashboard') || icon === 'dashboard') {
          targetHref = 'dashboard.html';
          routeKey = 'dashboard';
        } else if (text.includes('order') || icon === 'shopping_cart') {
          targetHref = 'orders.html';
          routeKey = 'orders';
        } else if (text.includes('inventory') || icon === 'inventory_2') {
          targetHref = 'inventory.html';
          routeKey = 'inventory';
        } else if (text.includes('supplier') || icon === 'factory') {
          targetHref = 'suppliers.html';
          routeKey = 'suppliers';
        } else if (text.includes('insight') || text.includes('ai') || icon === 'psychology') {
          targetHref = 'ai-insights.html';
          routeKey = 'ai_insights';
        } else if (text.includes('restock') || text.includes('approval') || icon === 'verified' || icon === 'fact_check') {
          targetHref = 'restock-approval.html';
          routeKey = 'restock_approval';
        } else if (text.includes('account') || text.includes('logout') || text.includes('sign out') || icon === 'account_circle') {
          targetHref = 'index.html';
          routeKey = 'login';
        }

        if (targetHref) {
          link.href = targetHref;
          if (routeKey === activeRoute && routeKey !== 'login') {
            link.className = 'flex items-center gap-3 px-4 py-3 rounded-lg text-[#ffb4a3] font-bold border-r-4 border-[#ff5c35] bg-[#1c2b3c] transition-colors';
            const iconEl = link.querySelector('.material-symbols-outlined');
            if (iconEl) iconEl.style.fontVariationSettings = "'FILL' 1";
          } else if (routeKey !== 'login') {
            link.className = 'flex items-center gap-3 px-4 py-3 rounded-lg text-[#bec6e0] opacity-75 hover:opacity-100 hover:bg-[#1c2b3c] transition-colors';
            const iconEl = link.querySelector('.material-symbols-outlined');
            if (iconEl) iconEl.style.fontVariationSettings = "'FILL' 0";
          }
        }
      });

      const brand = nav.querySelector('a:first-child');
      if (brand && !brand.getAttribute('href')) {
        brand.href = 'dashboard.html';
      }
    });

    document.querySelectorAll('button').forEach(btn => {
      const text = btn.textContent.toLowerCase();
      if (text.includes('new order') || text.includes('create order')) {
        btn.onclick = (e) => {
          e.preventDefault();
          const modal = document.getElementById('modal-new-order');
          if (modal) {
            modal.classList.replace('hidden', 'flex');
          }
        };
      }
    });
  }

  // --- TENANT DATA SYNCHRONIZATION ---
  function getActiveTenant() {
    try {
      const stored = localStorage.getItem('supplychain_current_org');
      if (stored) return JSON.parse(stored);
    } catch (e) {}
    return {
      id: 'org_tata_motors',
      name: 'Tata Motors',
      domain: 'tatamotors.com',
      industry: 'Automotive & EV Manufacturing',
      country: 'India'
    };
  }

  function syncTenantDataFromBackend() {
    const org = getActiveTenant();
    const token = localStorage.getItem('supplychain_session_token') || `tenant_session_1_${org.id}`;
    const headers = {
      'X-Organization-Id': org.id,
      'Authorization': `Bearer ${token}`
    };

    // 1. Sync Orders
    fetch('/api/orders', { headers })
      .then(res => res.ok ? res.json() : null)
      .then(data => {
        if (data && data.length > 0) {
          window.SupplyChainState.set('orders', data);
          if (typeof window.renderOrdersPage === 'function') window.renderOrdersPage('ALL');
        }
      })
      .catch(err => console.log('Orders sync fallback:', err));

    // 2. Sync Inventory
    fetch('/api/inventory', { headers })
      .then(res => res.ok ? res.json() : null)
      .then(data => {
        if (data && data.length > 0) {
          const mapped = data.map(i => ({
            sku: i.sku,
            name: i.name,
            category: i.category,
            warehouse: i.warehouse,
            onHand: i.on_hand,
            minSafety: i.min_safety,
            incoming: i.incoming,
            unitCost: i.unit_cost,
            turnover: i.turnover,
            status: i.status,
            statusColor: i.status_color
          }));
          window.SupplyChainState.set('inventory', mapped);
          if (typeof window.renderInventoryPage === 'function') window.renderInventoryPage('ALL');
        }
      })
      .catch(err => console.log('Inventory sync fallback:', err));

    // 3. Sync Approvals
    fetch('/api/approvals', { headers })
      .then(res => res.ok ? res.json() : null)
      .then(data => {
        if (data && data.length > 0) {
          const mapped = data.map(a => ({
            id: a.id,
            po_number: a.po_number,
            sku: a.sku,
            item: a.item,
            qty: a.qty,
            total_cost: a.total_cost,
            unit_price: a.unit_price,
            supplier: a.supplier,
            urgency: a.urgency,
            status: a.status,
            reason: a.reason,
            financial_impact: a.financial_impact,
            confidence_score: a.confidence_score,
            quotes: a.quotes || []
          }));
          window.SupplyChainState.set('approvals', mapped);
          if (typeof window.renderApprovalsPage === 'function') window.renderApprovalsPage();
        }
      })
      .catch(err => console.log('Approvals sync fallback:', err));

    // 4. Sync Suppliers
    fetch('/api/suppliers', { headers })
      .then(res => res.ok ? res.json() : null)
      .then(data => {
        if (data && data.length > 0) {
          window.SupplyChainState.set('suppliers', data);
        }
      })
      .catch(err => console.log('Suppliers sync fallback:', err));
  }

  // --- WIRE TOPBAR & TENANT HEADER INJECTION ---
  function wireTopBar() {
    const org = getActiveTenant();
    const headers = document.querySelectorAll('header');
    
    headers.forEach(header => {
      // Check if tenant badge already injected
      if (!header.querySelector('#sc-tenant-header-pill')) {
        const leftSection = header.querySelector('.flex.items-center.space-x-6, .flex.items-center.gap-3, div:first-child');
        const pill = document.createElement('div');
        pill.id = 'sc-tenant-header-pill';
        pill.className = 'flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[#1c2b3c] border border-[#273647] text-xs font-mono shadow-sm';
        pill.innerHTML = `
          <span class="w-2 h-2 rounded-full bg-[#7bd0ff] animate-pulse"></span>
          <span class="font-bold text-white uppercase tracking-tight">${org.name}</span>
          <span class="text-[#bec6e0] hidden md:inline">| SupplyChain.AI Enterprise</span>
          <a href="index.html" class="ml-1 text-[#ff5c35] hover:text-[#ffb4a3] font-bold text-[11px] hover:underline" title="Switch Organization Tenant">Switch</a>
        `;
        if (leftSection) {
          leftSection.appendChild(pill);
        } else {
          header.prepend(pill);
        }
      }
    });

    // Sync multi-tenant data from backend
    syncTenantDataFromBackend();

    document.querySelectorAll('header button, header a').forEach(el => {
      const text = el.textContent.toLowerCase();
      if (text.includes('restock approval')) {
        el.onclick = (e) => {
          e.preventDefault();
          window.location.href = 'restock-approval.html';
        };
      }
    });

    document.querySelectorAll('header button').forEach(btn => {
      const icon = btn.querySelector('.material-symbols-outlined');
      if (icon && icon.textContent.trim() === 'notifications') {
        const notifs = window.SupplyChainState.get('notifications') || [];
        const unreadCount = notifs.filter(n => !n.read).length;
        
        if (unreadCount > 0 && !btn.querySelector('.notif-badge')) {
          btn.classList.add('relative');
          const badge = document.createElement('span');
          badge.className = 'notif-badge absolute top-1 right-1 w-2.5 h-2.5 bg-[#ff5c35] rounded-full animate-pulse';
          btn.appendChild(badge);
        }

        btn.onclick = (e) => {
          e.preventDefault();
          renderNotificationsDrawer();
          document.getElementById('drawer-notifications').classList.toggle('translate-x-full');
        };
      }
    });

    const mobileMenuBtns = document.querySelectorAll('button span.material-symbols-outlined');
    mobileMenuBtns.forEach(span => {
      if (span.textContent.trim() === 'menu') {
        const btn = span.closest('button');
        btn.onclick = (e) => {
          e.preventDefault();
          toggleMobileDrawer();
        };
      }
    });
  }

  // --- MOBILE DRAWER ---
  function toggleMobileDrawer() {
    let mobileDrawer = document.getElementById('sc-mobile-drawer');
    if (!mobileDrawer) {
      mobileDrawer = document.createElement('div');
      mobileDrawer.id = 'sc-mobile-drawer';
      mobileDrawer.className = 'fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex flex-col p-6 text-white';
      mobileDrawer.innerHTML = `
        <div class="flex justify-between items-center mb-8 border-b border-[#273647] pb-4">
          <div class="flex items-center gap-3">
            <div class="w-8 h-8 rounded bg-[#ff5c35] text-[#5a0e00] flex items-center justify-center font-bold">S</div>
            <h2 class="font-bold text-lg">SupplyChain.AI</h2>
          </div>
          <button onclick="document.getElementById('sc-mobile-drawer').remove()" class="p-2">
            <span class="material-symbols-outlined">close</span>
          </button>
        </div>
        <div class="space-y-3 flex-1 overflow-y-auto text-base">
          <a href="dashboard.html" class="flex items-center gap-3 p-3 rounded-lg bg-[#1c2b3c]"><span class="material-symbols-outlined">dashboard</span> Dashboard</a>
          <a href="orders.html" class="flex items-center gap-3 p-3 rounded-lg hover:bg-[#1c2b3c]"><span class="material-symbols-outlined">shopping_cart</span> Orders & Logistics</a>
          <a href="inventory.html" class="flex items-center gap-3 p-3 rounded-lg hover:bg-[#1c2b3c]"><span class="material-symbols-outlined">inventory_2</span> Inventory Intelligence</a>
          <a href="suppliers.html" class="flex items-center gap-3 p-3 rounded-lg hover:bg-[#1c2b3c]"><span class="material-symbols-outlined">factory</span> Supplier Management</a>
          <a href="ai-insights.html" class="flex items-center gap-3 p-3 rounded-lg hover:bg-[#1c2b3c]"><span class="material-symbols-outlined">psychology</span> AI Demand Insights</a>
          <a href="restock-approval.html" class="flex items-center gap-3 p-3 rounded-lg hover:bg-[#1c2b3c]"><span class="material-symbols-outlined">fact_check</span> Restock Approvals</a>
          <a href="payments.html" class="flex items-center gap-3 p-3 rounded-lg hover:bg-[#1c2b3c]"><span class="material-symbols-outlined">payments</span> B2B Payments & Escrow</a>
        </div>
        <div class="pt-6 border-t border-[#273647] space-y-3">
          <button onclick="document.getElementById('modal-new-order').classList.replace('hidden','flex'); document.getElementById('sc-mobile-drawer').remove();" class="w-full bg-[#ff5c35] text-[#5a0e00] py-3 rounded-lg font-bold flex items-center justify-center gap-2">
            <span class="material-symbols-outlined">add</span> Create New Order
          </button>
          <a href="index.html" class="block text-center text-[#bec6e0] text-sm py-2">Sign Out</a>
        </div>
      `;
      document.body.appendChild(mobileDrawer);
    } else {
      mobileDrawer.remove();
    }
  }

  // --- RENDER NOTIFICATIONS ---
  function renderNotificationsDrawer() {
    const list = document.getElementById('notifs-list');
    if (!list) return;
    const notifs = window.SupplyChainState.get('notifications') || [];
    
    if (notifs.length === 0) {
      list.innerHTML = `<div class="text-center text-sm text-[#bec6e0] py-8">No notifications at this time.</div>`;
      return;
    }

    list.innerHTML = notifs.map(n => `
      <div class="p-3.5 rounded-xl border ${n.read ? 'bg-[#0d1c2d] border-[#273647]/50 opacity-70' : 'bg-[#122131] border-[#ff5c35]/40'} flex items-start gap-3 transition-all">
        <span class="material-symbols-outlined text-base mt-0.5 ${n.type === 'ai' ? 'text-[#ff5c35]' : n.type === 'alert' ? 'text-[#ffb4ab]' : 'text-[#7bd0ff]'}">
          ${n.type === 'ai' ? 'psychology' : n.type === 'alert' ? 'warning' : 'local_shipping'}
        </span>
        <div class="flex-1 min-w-0">
          <p class="text-xs text-white leading-snug">${n.title}</p>
          <span class="text-[10px] text-[#bec6e0] font-mono mt-1 block">${n.time}</span>
        </div>
      </div>
    `).join('');
  }

  window.markAllNotificationsRead = function () {
    const notifs = window.SupplyChainState.get('notifications') || [];
    notifs.forEach(n => n.read = true);
    window.SupplyChainState.set('notifications', notifs);
    renderNotificationsDrawer();
    document.querySelectorAll('.notif-badge').forEach(b => b.remove());
    window.showToast('Notifications Cleared', 'All alerts marked as read.', 'success');
  };

  // --- 7. ORDERS PAGE ---
  function initOrdersPage() {
    window.renderOrdersPage = function (filterStatus = 'ALL') {
      const orders = window.SupplyChainState.get('orders') || [];
      const tableBody = document.querySelector('tbody');
      
      let filteredOrders = orders;
      if (filterStatus && filterStatus !== 'ALL') {
        filteredOrders = orders.filter(o => o.status.toUpperCase().includes(filterStatus.toUpperCase()));
      }

      if (tableBody) {
        tableBody.innerHTML = filteredOrders.map((ord, idx) => `
          <tr class="border-b border-[#273647] hover:bg-[#1c2b3c]/50 transition-colors cursor-pointer ${idx === 0 ? 'bg-[#1c2b3c]/30' : ''}" onclick="window.selectOrder('${ord.id}')">
            <td class="py-4 px-4 font-mono font-bold text-[#7bd0ff]">${ord.id}</td>
            <td class="py-4 px-4">
              <div class="font-bold text-white">${ord.item}</div>
              <div class="text-xs text-[#bec6e0]">${ord.supplier} &bull; <span class="font-mono">${ord.sku}</span></div>
            </td>
            <td class="py-4 px-4 text-xs text-[#d4e4fa]">
              <div>${ord.origin}</div>
              <div class="text-[#bec6e0]">&rarr; ${ord.destination}</div>
            </td>
            <td class="py-4 px-4">
              <span class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium font-mono ${
                ord.status === 'Delivered' ? 'bg-[#009ed5]/20 text-[#7bd0ff]' :
                ord.status === 'Customs Hold' ? 'bg-[#93000a]/40 text-[#ffb4ab]' :
                'bg-[#ff5c35]/20 text-[#ffb4a3]'
              }">
                <span class="w-1.5 h-1.5 rounded-full ${ord.status === 'Delivered' ? 'bg-[#7bd0ff]' : ord.status === 'Customs Hold' ? 'bg-[#ffb4ab]' : 'bg-[#ff5c35]'}"></span>
                ${ord.status}
              </span>
            </td>
            <td class="py-4 px-4 font-mono text-xs text-white">${ord.eta}</td>
            <td class="py-4 px-4 font-mono font-bold text-[#7bd0ff]">${ord.value}</td>
            <td class="py-4 px-4 text-right">
              <button onclick="event.stopPropagation(); window.selectOrder('${ord.id}')" class="p-1.5 hover:bg-[#273647] rounded-lg text-[#bec6e0] hover:text-white transition-colors" title="Inspect Telemetry">
                <span class="material-symbols-outlined text-sm">visibility</span>
              </button>
            </td>
          </tr>
        `).join('');
      }

      if (filteredOrders.length > 0) {
        window.selectOrder(filteredOrders[0].id, false);
      }
    };

    window.selectOrder = function (orderId, showToastAlert = true) {
      const orders = window.SupplyChainState.get('orders') || [];
      const order = orders.find(o => o.id === orderId);
      if (!order) return;

      const detailContainer = document.querySelector('.lg\\:col-span-4, .md\\:col-span-4');
      if (detailContainer) {
        detailContainer.innerHTML = `
          <div class="bg-[#051424] border border-[#273647] rounded-2xl p-6 shadow-xl sticky top-24">
            <div class="flex justify-between items-start mb-6">
              <div>
                <span class="text-[10px] font-mono text-[#bec6e0] uppercase">Tracking Inspector</span>
                <h3 class="font-bold text-xl text-white">${order.id}</h3>
                <p class="text-xs text-[#7bd0ff] font-mono mt-0.5">${order.carrier}</p>
              </div>
              <span class="px-2.5 py-1 rounded-full text-xs font-mono font-bold ${
                order.status === 'Delivered' ? 'bg-[#009ed5]/20 text-[#7bd0ff]' :
                order.status === 'Customs Hold' ? 'bg-[#93000a]/40 text-[#ffb4ab]' :
                'bg-[#ff5c35]/20 text-[#ffb4a3]'
              }">${order.status}</span>
            </div>

            <div class="space-y-3 mb-6 p-3 bg-[#0d1c2d] border border-[#273647] rounded-xl text-xs">
              <div class="flex justify-between"><span class="text-[#bec6e0]">Item Cargo:</span><span class="font-bold text-white">${order.item}</span></div>
              <div class="flex justify-between"><span class="text-[#bec6e0]">Supplier:</span><span class="text-[#d4e4fa]">${order.supplier}</span></div>
              <div class="flex justify-between"><span class="text-[#bec6e0]">Value:</span><span class="font-mono text-[#7bd0ff] font-bold">${order.value}</span></div>
              <div class="flex justify-between"><span class="text-[#bec6e0]">Estimated Arrival:</span><span class="font-mono text-white">${order.eta}</span></div>
            </div>

            <h4 class="font-bold text-xs font-mono text-[#bec6e0] uppercase mb-4">Milestone Telemetry</h4>
            <div class="space-y-4 relative before:absolute before:left-3 before:top-2 before:bottom-2 before:w-0.5 before:bg-[#273647]">
              ${order.timeline.map(t => `
                <div class="flex items-start gap-3 relative z-10 text-xs">
                  <div class="w-6 h-6 rounded-full flex items-center justify-center shrink-0 ${t.done ? 'bg-[#ff5c35] text-[#5a0e00]' : 'bg-[#1c2b3c] text-[#bec6e0] border border-[#273647]'}">
                    <span class="material-symbols-outlined text-xs">${t.done ? 'check' : 'radio_button_unchecked'}</span>
                  </div>
                  <div>
                    <div class="font-bold text-white">${t.title}</div>
                    <div class="text-[#bec6e0] text-[11px] mt-0.5">${t.desc}</div>
                    <div class="text-[10px] font-mono text-[#7bd0ff] mt-1">${t.time}</div>
                  </div>
                </div>
              `).join('')}
            </div>

            ${order.status === 'Customs Hold' ? `
              <div class="mt-6 pt-4 border-t border-[#273647]">
                <button onclick="window.showToast('Customs Exemption Expedited', 'Autonomous Annex VII paperwork dispatched to border authority.', 'ai');" class="w-full py-2.5 bg-[#ff5c35] text-[#5a0e00] rounded-lg font-bold text-xs hover:bg-[#ffb4a3] transition-colors flex items-center justify-center gap-2">
                  <span class="material-symbols-outlined text-sm">bolt</span>
                  <span>Autonomous Customs Expedite</span>
                </button>
              </div>
            ` : ''}
          </div>
        `;
      }
      if (showToastAlert) {
        window.showToast('Inspecting Order ' + order.id, `${order.item} (${order.status})`, 'ai');
      }
    };

    // Wire search inputs
    document.querySelectorAll('input[type="text"]').forEach(input => {
      input.addEventListener('input', (e) => {
        const q = e.target.value.toLowerCase();
        const rows = document.querySelectorAll('tbody tr');
        rows.forEach(r => {
          r.style.display = r.textContent.toLowerCase().includes(q) ? '' : 'none';
        });
      });
    });

    // Wire filter buttons
    document.querySelectorAll('.flex-wrap button, .overflow-x-auto button').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const text = btn.textContent.toUpperCase();
        document.querySelectorAll('.flex-wrap button').forEach(b => {
          b.className = 'px-3 py-1 rounded-full bg-surface-container-high text-secondary hover:text-white font-mono text-xs transition-colors';
        });
        btn.className = 'px-3 py-1 rounded-full bg-primary-container/20 text-primary border border-primary/30 font-mono text-xs font-bold';

        if (text.includes('TRANSIT')) {
          window.renderOrdersPage('IN TRANSIT');
        } else if (text.includes('CUSTOMS') || text.includes('HOLD')) {
          window.renderOrdersPage('CUSTOMS HOLD');
        } else if (text.includes('DELIVERED')) {
          window.renderOrdersPage('DELIVERED');
        } else {
          window.renderOrdersPage('ALL');
        }
      });
    });

    window.renderOrdersPage('ALL');
  }

  // --- 8. INVENTORY PAGE ---
  function initInventoryPage() {
    window.renderInventoryPage = function (filterStatus = 'ALL') {
      const inv = window.SupplyChainState.get('inventory') || [];
      const tableBody = document.querySelector('tbody');

      let filtered = inv;
      if (filterStatus && filterStatus !== 'ALL') {
        filtered = inv.filter(i => i.status.toUpperCase().includes(filterStatus.toUpperCase()));
      }

      if (tableBody) {
        tableBody.innerHTML = filtered.map(i => `
          <tr class="border-b border-[#273647] hover:bg-[#1c2b3c]/50 transition-colors">
            <td class="py-4 px-4 font-mono text-[#7bd0ff] font-bold">${i.sku}</td>
            <td class="py-4 px-4">
              <div class="font-bold text-white">${i.name}</div>
              <div class="text-xs text-[#bec6e0]">${i.category}</div>
            </td>
            <td class="py-4 px-4 text-xs text-[#d4e4fa]">${i.warehouse}</td>
            <td class="py-4 px-4 font-mono font-bold ${i.onHand < i.minSafety ? 'text-[#ffb4ab]' : 'text-white'}">${i.onHand.toLocaleString()} units</td>
            <td class="py-4 px-4 font-mono text-xs text-[#bec6e0]">${i.minSafety.toLocaleString()} units</td>
            <td class="py-4 px-4">
              <span class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium font-mono ${
                i.status === 'Optimal' ? 'bg-[#009ed5]/20 text-[#7bd0ff]' :
                i.status === 'Critical Low' ? 'bg-[#93000a]/40 text-[#ffb4ab]' :
                'bg-[#ff5c35]/20 text-[#ffb4a3]'
              }">
                ${i.status}
              </span>
            </td>
            <td class="py-4 px-4 text-right">
              <button onclick="window.SupplyChainActions.restockSku('${i.sku}')" class="px-3 py-1.5 rounded-lg bg-[#ff5c35] text-[#5a0e00] font-bold text-xs hover:bg-[#ffb4a3] transition-colors flex items-center gap-1.5 ml-auto">
                <span class="material-symbols-outlined text-xs">add_shopping_cart</span>
                <span>Restock SKU</span>
              </button>
            </td>
          </tr>
        `).join('');
      }
    };

    document.querySelectorAll('input[type="text"]').forEach(input => {
      input.addEventListener('input', (e) => {
        const q = e.target.value.toLowerCase();
        document.querySelectorAll('tbody tr').forEach(r => {
          r.style.display = r.textContent.toLowerCase().includes(q) ? '' : 'none';
        });
      });
    });

    document.querySelectorAll('.flex-wrap button').forEach(btn => {
      btn.addEventListener('click', () => {
        const text = btn.textContent.toUpperCase();
        document.querySelectorAll('.flex-wrap button').forEach(b => {
          b.className = 'px-3 py-1 rounded-full bg-surface-container-high text-secondary hover:text-white font-mono text-xs transition-colors';
        });
        btn.className = 'px-3 py-1 rounded-full bg-primary-container/20 text-primary border border-primary/30 font-mono text-xs font-bold';

        if (text.includes('OPTIMAL')) {
          window.renderInventoryPage('OPTIMAL');
        } else if (text.includes('WARNING')) {
          window.renderInventoryPage('WARNING');
        } else if (text.includes('CRITICAL')) {
          window.renderInventoryPage('CRITICAL');
        } else {
          window.renderInventoryPage('ALL');
        }
      });
    });

    window.renderInventoryPage('ALL');
  }

  // --- 9. SUPPLIERS PAGE ---
  function initSuppliersPage() {
    document.querySelectorAll('input[type="text"]').forEach(input => {
      input.addEventListener('input', (e) => {
        const q = e.target.value.toLowerCase();
        document.querySelectorAll('.grid > div').forEach(card => {
          card.style.display = card.textContent.toLowerCase().includes(q) ? '' : 'none';
        });
      });
    });
  }

  // --- 10. AI INSIGHTS PAGE ---
  function initAiInsightsPage() {
    // All interactive triggers bound via onclick
  }

  // --- 11. RESTOCK APPROVAL PAGE ---
  function initRestockApprovalPage() {
    window.renderApprovalsPage = function () {
      const approvals = window.SupplyChainState.get('approvals') || [];
      const container = document.querySelector('.space-y-6') || document.querySelector('.grid');

      if (approvals.length === 0 && container) {
        container.innerHTML = `
          <div class="bg-[#0d1c2d] border border-[#273647] rounded-2xl p-12 text-center text-[#bec6e0] max-w-2xl mx-auto my-8">
            <span class="material-symbols-outlined text-6xl text-[#7bd0ff] mb-4">check_circle</span>
            <h3 class="text-xl font-bold text-white mb-2">All Restock Authorizations Cleared</h3>
            <p class="text-sm text-[#bec6e0] mb-6">There are currently no pending purchase orders requiring executive sign-off.</p>
            <a href="dashboard.html" class="inline-flex items-center gap-2 px-4 py-2 bg-[#1c2b3c] hover:bg-[#273647] text-white rounded-lg text-sm transition-colors">
              <span class="material-symbols-outlined text-sm">dashboard</span> Return to Dashboard
            </a>
          </div>
        `;
      }
    };
    window.renderApprovalsPage();
  }

  // --- 12. DASHBOARD PAGE ---
  function initDashboardPage() {
    const kpi = window.SupplyChainState.get('kpi') || {};
    const orderCountEl = document.querySelector('.font-display-lg');
    if (orderCountEl && kpi.todayOrders) {
      orderCountEl.textContent = kpi.todayOrders.toLocaleString();
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initUnifiedUI);
  } else {
    initUnifiedUI();
  }

})();
