import React, { useState, useRef, useEffect } from 'react';
import { Download, Check, Truck, Package, MessageSquare, Plus, ExternalLink, FileSpreadsheet, Bell, Mail, ArrowUpRight, Search } from 'lucide-react';
import { Order } from '../types';
import { INITIAL_ORDERS } from '../data/constants';

interface MerchantDashboardProps {
  contactNumber: string;
}

export const MerchantDashboardDemo: React.FC<MerchantDashboardProps> = ({ contactNumber }) => {
  const [orders, setOrders] = useState<Order[]>(INITIAL_ORDERS);
  const [selectedOrder, setSelectedOrder] = useState<Order>(INITIAL_ORDERS[0]);
  const [statusFilter, setStatusFilter] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const toastTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  const cleanPhone = contactNumber.replace(/[^0-9]/g, '');

  const showToast = (msg: string) => {
    // Clear any existing toast timeout
    if (toastTimeoutRef.current) {
      clearTimeout(toastTimeoutRef.current);
    }
    
    setToastMessage(msg);
    toastTimeoutRef.current = setTimeout(() => {
      setToastMessage(null);
      toastTimeoutRef.current = null;
    }, 3500);
  };

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (toastTimeoutRef.current) {
        clearTimeout(toastTimeoutRef.current);
      }
    };
  }, []);

  const handleStatusChange = (orderId: string, newStatus: Order['status']) => {
    setOrders((prev) =>
      prev.map((ord) => (ord.id === orderId ? { ...ord, status: newStatus } : ord))
    );
    if (selectedOrder.id === orderId) {
      setSelectedOrder((prev) => ({ ...prev, status: newStatus }));
    }
    showToast(`Order status updated to "${newStatus}"! Notification sent.`);
  };

  const handleSimulateIncomingOrder = () => {
    const randomId = Math.floor(1043 + Math.random() * 50);
    const newOrder: Order = {
      id: `ord-${randomId}`,
      orderNumber: `#${randomId}`,
      customerName: 'Dennis Kiprono',
      phone: '+254 720 112 233',
      item: 'Mesh Chair (Executive High-Back)',
      quantity: 15,
      area: 'Upper Hill, Nairobi',
      source: 'TikTok',
      status: 'New',
      time: 'Just now',
      photoUrl: '/src/assets/images/nuricha_retail_office_1790958269344.jpg',
      priceKes: 138750,
      paymentMethod: 'M-Pesa Buy Goods Till 5412345',
      mpesaRef: 'QK89TZ77BB',
      paymentStatus: 'Paid',
    };

    setOrders([newOrder, ...orders]);
    setSelectedOrder(newOrder);
    showToast(`🔔 New TikTok Lead Captured: Dennis Kiprono ordered 15 chairs (KES 138,750 via M-Pesa Till)!`);
  };

  const handleExportCSV = () => {
    const headers = 'Order,Customer,Phone,Item,Quantity,Area,Source,Status,TotalKES\n';
    const rows = orders
      .map(
        (o) =>
          `"${o.orderNumber}","${o.customerName}","${o.phone}","${o.item}",${o.quantity},"${o.area}","${o.source}","${o.status}",${o.priceKes}`
      )
      .join('\n');

    const blob = new Blob([headers + rows], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.setAttribute('href', url);
    link.setAttribute('download', `nuricha_orders_${Date.now()}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    showToast('Orders exported to CSV spreadsheet successfully!');
  };

  const filteredOrders = orders.filter((o) => {
    const matchesStatus = statusFilter === 'All' || o.status === statusFilter;
    const matchesSearch =
      o.customerName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      o.orderNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
      o.area.toLowerCase().includes(searchQuery.toLowerCase()) ||
      o.item.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesStatus && matchesSearch;
  });

  const countNew = orders.filter((o) => o.status === 'New').length;
  const countProgress = orders.filter((o) => o.status === 'Packed' || o.status === 'On the way').length;
  const countDelivered = orders.filter((o) => o.status === 'Delivered').length;

  return (
    <section id="dashboard" className="py-20 dark:bg-slate-900/30 bg-slate-50/60 border-b dark:border-slate-800 border-slate-200 relative transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
          <div className="text-xs font-semibold dark:text-teal-400 text-emerald-700 tracking-wider uppercase">
            Order Fulfillment Center
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold dark:text-white text-slate-900 tracking-tight font-heading">
            You Receive Every Detail in One Dashboard
          </h2>
          <p className="dark:text-slate-300 text-slate-600 text-sm sm:text-base">
            No messy WhatsApp chat histories or missed messages. Every customer conversation turns into structured, actionable order records with photos, locations, and instant dispatch controls.
          </p>
        </div>

        {/* Live Dashboard Container Window */}
        <div className="rounded-2xl border dark:border-slate-800 border-slate-200/90 dark:bg-slate-950 bg-white shadow-2xl overflow-hidden transition-colors">
          
          {/* Top Browser URL Bar */}
          <div className="dark:bg-slate-900 bg-slate-100 px-4 py-3 border-b dark:border-slate-800 border-slate-200 flex items-center justify-between text-xs">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-red-500/80" />
              <div className="w-3 h-3 rounded-full bg-amber-500/80" />
              <div className="w-3 h-3 rounded-full bg-emerald-500/80" />
              <span className="ml-2 font-mono text-[11px] dark:text-slate-400 text-slate-600 dark:bg-slate-950 bg-white px-3 py-1 rounded border dark:border-slate-800 border-slate-300 hidden sm:inline-block shadow-2xs">
                nuricha.co.ke/orders
              </span>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={handleSimulateIncomingOrder}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg dark:bg-teal-500/10 dark:hover:bg-teal-500/20 dark:text-teal-300 dark:border-teal-500/30 bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-300 text-xs font-semibold cursor-pointer transition-colors shadow-2xs"
              >
                <Plus className="w-3.5 h-3.5 text-emerald-600 dark:text-teal-400" />
                <span>Simulate Incoming Order</span>
              </button>

              <button
                onClick={handleExportCSV}
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold cursor-pointer transition-colors shadow-xs"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Export to Sheet</span>
              </button>
            </div>
          </div>

          {/* Toast Notification Alert */}
          {toastMessage && (
            <div className="dark:bg-emerald-950 dark:border-emerald-800 bg-emerald-100 border-emerald-300 dark:text-emerald-200 text-emerald-900 border-b text-xs px-4 py-2.5 flex items-center justify-between animate-fadeIn">
              <div className="flex items-center gap-2">
                <Bell className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                <span className="font-semibold">{toastMessage}</span>
              </div>
              <button
                onClick={() => setToastMessage(null)}
                className="text-emerald-700 dark:text-emerald-400 hover:opacity-80 text-xs font-bold cursor-pointer"
              >
                ✕
              </button>
            </div>
          )}

          {/* KPI Stat Cards */}
          <div className="p-6 border-b dark:border-slate-800/80 border-slate-200 grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="p-4 rounded-xl dark:bg-slate-900/80 bg-slate-50 border dark:border-slate-800 border-slate-200/80 shadow-xs">
              <div className="text-xs dark:text-slate-400 text-slate-500 font-medium">New Today</div>
              <div className="text-3xl font-extrabold dark:text-white text-slate-900 mt-1 tabular-nums font-heading">
                {countNew}
              </div>
              <div className="text-xs dark:text-teal-400 text-emerald-700 mt-1 flex items-center gap-1 font-semibold">
                <span>9 came directly from TikTok</span>
              </div>
            </div>

            <div className="p-4 rounded-xl dark:bg-slate-900/80 bg-slate-50 border dark:border-slate-800 border-slate-200/80 shadow-xs">
              <div className="text-xs dark:text-slate-400 text-slate-500 font-medium">In Progress</div>
              <div className="text-3xl font-extrabold text-amber-500 mt-1 tabular-nums font-heading">
                {countProgress}
              </div>
              <div className="text-xs dark:text-slate-400 text-slate-500 mt-1">Packed or currently on the way</div>
            </div>

            <div className="p-4 rounded-xl dark:bg-slate-900/80 bg-slate-50 border dark:border-slate-800 border-slate-200/80 shadow-xs">
              <div className="text-xs dark:text-slate-400 text-slate-500 font-medium">Delivered (This Week)</div>
              <div className="text-3xl font-extrabold text-emerald-600 mt-1 tabular-nums font-heading">
                {countDelivered + 24}
              </div>
              <div className="text-xs dark:text-slate-400 text-slate-500 mt-1">Total revenue: KES 842,000</div>
            </div>
          </div>

          {/* Controls: Search & Status Filters */}
          <div className="px-6 py-4 border-b dark:border-slate-800/80 border-slate-200 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 dark:bg-slate-950/80 bg-white">
            {/* Filter Tabs */}
            <div className="flex items-center gap-1 overflow-x-auto p-1 dark:bg-slate-900 bg-slate-100 rounded-lg text-xs">
              {['All', 'New', 'Packed', 'On the way', 'Delivered'].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setStatusFilter(tab)}
                  className={`px-3 py-1.5 font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                    statusFilter === tab
                      ? 'bg-teal-400 text-slate-950 shadow-xs font-bold'
                      : 'dark:text-slate-400 text-slate-600 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>

            {/* Search input */}
            <div className="relative">
              <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                placeholder="Search customer, area, or item..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full sm:w-64 pl-8 pr-3 py-1.5 text-xs dark:bg-slate-900 bg-white dark:text-slate-200 text-slate-800 border dark:border-slate-800 border-slate-300 rounded-lg outline-none focus:border-emerald-500 shadow-2xs"
              />
            </div>
          </div>

          {/* Dashboard Main Grid: Orders Table + Order Detail Inspector */}
          <div className="p-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            
            {/* Orders Table */}
            <div className="lg:col-span-7 overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-slate-800 text-[11px] text-slate-400 uppercase tracking-wider">
                    <th className="py-2.5 px-3">Order</th>
                    <th className="py-2.5 px-3">Customer</th>
                    <th className="py-2.5 px-3">Item & Qty</th>
                    <th className="py-2.5 px-3">Area</th>
                    <th className="py-2.5 px-3">Source</th>
                    <th className="py-2.5 px-3">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/60">
                  {filteredOrders.map((ord) => {
                    const isSelected = selectedOrder.id === ord.id;
                    return (
                      <tr
                        key={ord.id}
                        onClick={() => setSelectedOrder(ord)}
                        className={`cursor-pointer transition-colors ${
                          isSelected
                            ? 'bg-teal-950/40 text-white'
                            : 'hover:bg-slate-900/60 text-slate-300'
                        }`}
                      >
                        <td className="py-3 px-3 font-mono font-semibold text-teal-400">
                          {ord.orderNumber}
                        </td>
                        <td className="py-3 px-3 font-medium text-white whitespace-nowrap">
                          {ord.customerName}
                        </td>
                        <td className="py-3 px-3">
                          <span className="font-semibold">{ord.quantity}x</span> {ord.item}
                        </td>
                        <td className="py-3 px-3 text-slate-400 whitespace-nowrap">
                          {ord.area}
                        </td>
                        <td className="py-3 px-3">
                          <span
                            className={`font-semibold text-[11px] ${
                              ord.source === 'TikTok' ? 'text-teal-400' : 'text-emerald-400'
                            }`}
                          >
                            {ord.source}
                          </span>
                        </td>
                        <td className="py-3 px-3 whitespace-nowrap">
                          <span
                            className={`inline-block px-2 py-0.5 rounded text-[10px] font-semibold ${
                              ord.status === 'New'
                                ? 'bg-emerald-950 text-emerald-300 border border-emerald-800'
                                : ord.status === 'Packed'
                                ? 'bg-sky-950 text-sky-300 border border-sky-800'
                                : ord.status === 'On the way'
                                ? 'bg-amber-950 text-amber-300 border border-amber-800'
                                : 'bg-slate-800 text-slate-400'
                            }`}
                          >
                            {ord.status}
                          </span>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>

              {filteredOrders.length === 0 && (
                <div className="text-center py-8 text-slate-500 text-xs">
                  No orders found matching your filter criteria.
                </div>
              )}
            </div>

            {/* Order Inspector Card (as seen in Page 4 screenshot) */}
            <div className="lg:col-span-5 bg-slate-900 rounded-xl p-5 border border-slate-800 space-y-4 shadow-lg">
              
              <div className="flex items-center justify-between pb-3 border-b border-slate-800">
                <div className="flex items-center gap-2">
                  <span className="font-bold text-base text-white">Order {selectedOrder.orderNumber}</span>
                  <span className="text-[11px] font-semibold text-emerald-400 bg-emerald-950/80 px-2 py-0.5 rounded border border-emerald-800">
                    {selectedOrder.status}
                  </span>
                </div>
                <span className="text-[11px] text-slate-400">{selectedOrder.time}</span>
              </div>

              {/* Photo preview container */}
              <div className="grid grid-cols-12 gap-3 items-center">
                <div className="col-span-5 rounded-lg overflow-hidden bg-slate-950 border border-slate-800 h-28 flex flex-col items-center justify-center relative">
                  <img
                    src={selectedOrder.photoUrl || '/src/assets/images/nuricha_retail_office_1790958269344.jpg'}
                    alt="Customer submitted photo"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                  <span className="absolute bottom-1 right-1 text-[9px] bg-slate-950/80 px-1.5 py-0.5 rounded text-slate-300">
                    Client photo
                  </span>
                </div>

                <div className="col-span-7 space-y-2 text-xs">
                  <div>
                    <span className="text-slate-400 block text-[10px] uppercase">Customer</span>
                    <span className="font-bold text-white text-sm">{selectedOrder.customerName}</span>
                  </div>
                  <div>
                    <span className="text-slate-400 block text-[10px] uppercase">Phone</span>
                    <a
                      href={`tel:${selectedOrder.phone}`}
                      className="font-mono text-teal-400 hover:underline"
                    >
                      {selectedOrder.phone}
                    </a>
                  </div>
                  <div>
                    <span className="text-slate-400 block text-[10px] uppercase">Order</span>
                    <span className="font-semibold text-slate-200">
                      {selectedOrder.quantity} x {selectedOrder.item}
                    </span>
                  </div>
                </div>
              </div>

              {/* Delivery and Financials */}
              <div className="p-3 rounded-lg bg-slate-950/80 border border-slate-800/80 grid grid-cols-2 gap-2 text-xs">
                <div>
                  <span className="text-slate-500 block text-[10px]">Deliver to</span>
                  <span className="text-slate-200 font-medium">{selectedOrder.area}</span>
                </div>
                <div>
                  <span className="text-slate-500 block text-[10px]">Traffic Source</span>
                  <span className="text-teal-400 font-medium">{selectedOrder.source} Video</span>
                </div>
                <div>
                  <span className="text-slate-500 block text-[10px]">Order Value</span>
                  <span className="text-white font-bold tabular-nums">
                    KES {selectedOrder.priceKes.toLocaleString()}
                  </span>
                </div>
                <div>
                  <span className="text-slate-500 block text-[10px]">Payment Status</span>
                  <span className="text-emerald-400 font-bold text-[11px] block">
                    ✓ Paid via M-Pesa
                  </span>
                </div>
                <div className="col-span-2 pt-1 border-t border-slate-800/80 flex items-center justify-between text-[11px]">
                  <span className="text-slate-400 text-[10px]">
                    Method: <strong className="text-emerald-300">{selectedOrder.paymentMethod || 'M-Pesa Buy Goods Till 5412345'}</strong>
                  </span>
                  <span className="text-slate-400 text-[10px]">
                    Ref: <strong className="font-mono text-teal-300">{selectedOrder.mpesaRef || 'QK87JH29LM'}</strong>
                  </span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="space-y-2 pt-2">
                <div className="grid grid-cols-2 gap-2">
                  <button
                    onClick={() => handleStatusChange(selectedOrder.id, 'Packed')}
                    className="w-full py-2 px-3 rounded-lg bg-teal-500/20 hover:bg-teal-500/30 text-teal-300 border border-teal-500/40 text-xs font-semibold cursor-pointer transition-colors"
                  >
                    Mark as Packed
                  </button>

                  <button
                    onClick={() => handleStatusChange(selectedOrder.id, 'On the way')}
                    className="w-full py-2 px-3 rounded-lg bg-amber-500/20 hover:bg-amber-500/30 text-amber-300 border border-amber-500/40 text-xs font-semibold cursor-pointer transition-colors"
                  >
                    Mark On the Way
                  </button>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <a
                    href={`https://wa.me/${cleanPhone}?text=${encodeURIComponent(
                      `Hi ${selectedOrder.customerName}, this is Nuricha support regarding your order ${selectedOrder.orderNumber}.`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-2 px-3 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold text-center flex items-center justify-center gap-1.5 transition-colors"
                  >
                    <MessageSquare className="w-3.5 h-3.5" />
                    <span>Open Chat</span>
                  </a>

                  <button
                    onClick={() => handleStatusChange(selectedOrder.id, 'Delivered')}
                    className="w-full py-2 px-3 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-medium cursor-pointer transition-colors"
                  >
                    Mark as Delivered
                  </button>
                </div>
              </div>

              {/* Integration Sync Tags */}
              <div className="pt-3 border-t border-slate-800 flex flex-wrap items-center gap-2 text-[10px] text-slate-400">
                <span className="text-slate-500">Auto-sent to:</span>
                <span className="px-2 py-0.5 rounded bg-slate-950 border border-slate-800 text-emerald-400">
                  Google Sheet
                </span>
                <span className="px-2 py-0.5 rounded bg-slate-950 border border-teal-800/80 text-teal-300 font-semibold">
                  M-Pesa Tax Invoice (WhatsApp)
                </span>
                <span className="px-2 py-0.5 rounded bg-slate-950 border border-slate-800 text-sky-400">
                  Team WhatsApp Alert
                </span>
              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
