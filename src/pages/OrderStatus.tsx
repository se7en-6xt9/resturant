import React, { useState } from 'react';
import { useStore, Order } from '../store/useStore';
import { Search, Package, Clock, CheckCircle2, Download } from 'lucide-react';
import { format } from 'date-fns';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';

export function OrderStatus() {
  const { orders } = useStore();
  const [searchId, setSearchId] = useState('');
  const [searchedOrder, setSearchedOrder] = useState<Order | null>(null);

  // By default, let's show the most recent order if none searched
  // Or show a list of recent ones. Let's just default to the first order if available.
  const displayOrder = searchedOrder || (orders.length > 0 ? orders[0] : null);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchId.trim()) {
      setSearchedOrder(null);
      return;
    }
    const found = orders.find(o => o.id.toLowerCase() === searchId.toLowerCase());
    setSearchedOrder(found || null);
  };

  const generatePDF = (order: Order) => {
    const doc = new jsPDF();
    
    // Header
    doc.setFontSize(24);
    doc.text('Brew Haven', 105, 20, { align: 'center' });
    doc.setFontSize(12);
    doc.text('Invoice / Receipt', 105, 28, { align: 'center' });
    
    // Order details
    doc.setFontSize(10);
    doc.text(`Order ID: ${order.id}`, 14, 45);
    doc.text(`Date: ${format(new Date(order.date), 'PPpp')}`, 14, 52);
    doc.text(`Customer Name: ${order.customerDetails.name}`, 14, 59);
    doc.text(`Phone: ${order.customerDetails.phone}`, 14, 66);
    
    // Items Table
    const tableData = order.items.map(item => [
      item.menuItem.name,
      item.quantity.toString(),
      `$${item.menuItem.price.toFixed(2)}`,
      `$${(item.menuItem.price * item.quantity).toFixed(2)}`
    ]);

    autoTable(doc, {
      startY: 75,
      head: [['Item', 'Qty', 'Unit Price', 'Total']],
      body: tableData,
      theme: 'striped',
      headStyles: { fillColor: [92, 61, 46] }, // coffee-700
    });

    const tax = order.total * 0.05;
    const finalTotal = order.total + tax;

    const finalY = (doc as any).lastAutoTable.finalY || 75;
    doc.text(`Subtotal: $${order.total.toFixed(2)}`, 140, finalY + 10);
    doc.text(`Tax (5%): $${tax.toFixed(2)}`, 140, finalY + 17);
    doc.setFontSize(12);
    doc.setFont('helvetica', 'bold');
    doc.text(`Total: $${finalTotal.toFixed(2)}`, 140, finalY + 25);

    doc.save(`Invoice_${order.id}.pdf`);
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'Pending': return <Clock className="text-yellow-500" size={32} />;
      case 'Preparing': return <Package className="text-blue-500" size={32} />;
      case 'Delivered': return <CheckCircle2 className="text-green-500" size={32} />;
      default: return <Clock size={32} />;
    }
  };

  return (
    <div className="min-h-screen py-16 bg-cream-50">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center mb-12">
          <h1 className="text-4xl font-serif font-bold text-coffee-900 mb-4">Track Your Order</h1>
          <p className="text-coffee-600">Enter your order ID below to check its current status.</p>
        </div>

        <form onSubmit={handleSearch} className="mb-12 flex gap-3">
          <div className="relative flex-grow">
            <input
              type="text"
              value={searchId}
              onChange={(e) => setSearchId(e.target.value)}
              placeholder="e.g. ORD-1A2B3C"
              className="w-full pl-12 pr-4 py-3 rounded-xl border border-cream-200 bg-white focus:outline-none focus:ring-2 focus:ring-coffee-400 text-coffee-900 shadow-sm"
            />
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-coffee-400" size={20} />
          </div>
          <button 
            type="submit"
            className="px-6 py-3 bg-coffee-600 text-cream-50 rounded-xl font-semibold hover:bg-coffee-700 transition shadow-sm"
          >
            Track
          </button>
        </form>

        {searchId && searchedOrder === null && (
          <div className="bg-red-50 text-red-600 p-4 rounded-xl text-center">
            Order not found. Please check the ID and try again.
          </div>
        )}

        {displayOrder && (
          <div className="bg-white rounded-2xl shadow-sm border border-cream-100 overflow-hidden">
            <div className="bg-coffee-50 p-6 border-b border-cream-200 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
              <div>
                <h2 className="text-xl font-bold text-coffee-900">Order #{displayOrder.id}</h2>
                <p className="text-coffee-600 text-sm">{format(new Date(displayOrder.date), 'PPpp')}</p>
              </div>
              <div className="flex items-center gap-3 bg-white px-4 py-2 rounded-full border border-cream-200 shadow-sm">
                {getStatusIcon(displayOrder.status)}
                <span className="font-semibold text-coffee-900">{displayOrder.status}</span>
              </div>
            </div>

            <div className="p-6">
              <h3 className="font-serif font-bold text-lg text-coffee-900 mb-4">Order Details</h3>
              <div className="space-y-4 mb-6">
                {displayOrder.items.map((item) => (
                  <div key={item.menuItem.id} className="flex justify-between text-coffee-800">
                    <div>
                      <span className="font-medium">{item.quantity}x</span> {item.menuItem.name}
                    </div>
                    <span>${(item.menuItem.price * item.quantity).toFixed(2)}</span>
                  </div>
                ))}
              </div>
              
              <div className="border-t border-cream-200 pt-4 mb-6 space-y-2 text-coffee-800 text-sm">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span>${displayOrder.total.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Tax</span>
                  <span>${(displayOrder.total * 0.05).toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-lg font-bold text-coffee-900 pt-2">
                  <span>Total</span>
                  <span>${(displayOrder.total * 1.05).toFixed(2)}</span>
                </div>
              </div>

              <div className="bg-cream-50 p-4 rounded-xl mb-6">
                <h4 className="font-semibold text-coffee-900 text-sm mb-1">Customer Info</h4>
                <p className="text-coffee-700 text-sm">{displayOrder.customerDetails.name}</p>
                <p className="text-coffee-700 text-sm">{displayOrder.customerDetails.phone}</p>
                <p className="text-coffee-700 text-sm">{displayOrder.customerDetails.tableOrAddress}</p>
              </div>

              <button
                onClick={() => generatePDF(displayOrder)}
                className="w-full py-3 bg-coffee-100 text-coffee-800 rounded-xl font-medium hover:bg-coffee-200 transition flex items-center justify-center gap-2"
              >
                <Download size={18} /> Download Invoice PDF
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
