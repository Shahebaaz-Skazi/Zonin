import React, { useState } from 'react';
import { Box, Plus, Search, AlertTriangle, Check, Edit2, Save } from 'lucide-react';
import { useDemo } from '../../context/DemoContext';
import { CATEGORIES } from '../../data/mockData';

export const InventoryManager = () => {
  const { inventory, setInventory } = useDemo();
  const [selectedCat, setSelectedCat] = useState('Atta & Grains');
  const [search, setSearch] = useState('');
  const [showAddModal, setShowAddModal] = useState(false);

  // New item form state
  const [newItemName, setNewItemName] = useState('');
  const [newItemPrice, setNewItemPrice] = useState('');
  const [newItemStock, setNewItemStock] = useState('');

  const toggleAvailability = (id) => {
    setInventory((prev) =>
      prev.map((item) => (item.id === id ? { ...item, available: !item.available } : item))
    );
  };

  const updateStock = (id, newStock) => {
    setInventory((prev) =>
      prev.map((item) => (item.id === id ? { ...item, stock: Math.max(0, parseInt(newStock) || 0) } : item))
    );
  };

  const updatePrice = (id, newPrice) => {
    setInventory((prev) =>
      prev.map((item) => (item.id === id ? { ...item, price: Math.max(0, parseInt(newPrice) || 0) } : item))
    );
  };

  const handleAddItem = (e) => {
    e.preventDefault();
    if (!newItemName || !newItemPrice) return;
    const newItem = {
      id: `inv-${Date.now()}`,
      name: newItemName,
      price: parseInt(newItemPrice),
      stock: parseInt(newItemStock) || 10,
      available: true,
      category: selectedCat
    };
    setInventory([newItem, ...inventory]);
    setNewItemName('');
    setNewItemPrice('');
    setNewItemStock('');
    setShowAddModal(false);
  };

  const filteredItems = inventory.filter(
    (item) =>
      (selectedCat === 'All' || item.category === selectedCat) &&
      item.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="w-full min-h-full bg-[#F7F8FC] pb-24 p-4 space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-black text-navy">Inventory Manager</h1>
          <p className="text-xs text-slate-500">Manage stock availability & kirana retail prices</p>
        </div>

        <button
          onClick={() => setShowAddModal(true)}
          className="px-3 py-2 bg-mint hover:bg-mint-dark text-navy font-bold text-xs rounded-xl shadow flex items-center gap-1"
        >
          <Plus className="w-4 h-4" />
          <span>Add Custom Item</span>
        </button>
      </div>

      {/* Search Bar */}
      <div className="relative">
        <input
          type="text"
          placeholder="Search inventory items..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full py-2.5 pl-9 pr-4 bg-white border border-slate-200 rounded-xl text-xs font-semibold text-navy focus:outline-none focus:border-navy"
        />
        <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
      </div>

      {/* Category Pills */}
      <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-none">
        {['All', ...CATEGORIES.map((c) => c.name)].map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCat(cat)}
            className={`px-3 py-1.5 rounded-full text-xs font-bold whitespace-nowrap transition ${
              selectedCat === cat
                ? 'bg-navy text-white shadow'
                : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Items List */}
      <div className="space-y-2.5">
        {filteredItems.map((item) => (
          <div
            key={item.id}
            className={`p-3.5 rounded-2xl border transition-all ${
              item.available ? 'bg-white border-slate-200/80 shadow-sm' : 'bg-slate-100 border-slate-300 opacity-60'
            }`}
          >
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <span className="text-xs font-black text-navy">{item.name}</span>
                {item.stock < 5 && item.available && (
                  <span className="px-2 py-0.5 bg-amber/20 text-amber-dark font-extrabold text-[9px] rounded flex items-center gap-1">
                    <AlertTriangle className="w-3 h-3" /> LOW STOCK ({item.stock})
                  </span>
                )}
              </div>

              {/* In Stock / Out of Stock Toggle */}
              <button
                onClick={() => toggleAvailability(item.id)}
                className={`px-2.5 py-1 rounded-full text-[10px] font-black transition ${
                  item.available ? 'bg-mint/20 text-mint-dark' : 'bg-slate-300 text-slate-600'
                }`}
              >
                {item.available ? 'IN STOCK' : 'OUT OF STOCK'}
              </button>
            </div>

            {/* Price & Stock Edit Row */}
            <div className="flex items-center justify-between text-xs pt-1 border-t border-slate-100">
              <div className="flex items-center gap-2">
                <span className="text-slate-500 font-medium">Price:</span>
                <div className="flex items-center gap-1 font-bold">
                  <span>₹</span>
                  <input
                    type="number"
                    value={item.price}
                    onChange={(e) => updatePrice(item.id, e.target.value)}
                    className="w-16 px-1.5 py-0.5 bg-slate-50 border border-slate-200 rounded font-black text-navy text-xs"
                  />
                </div>
              </div>

              <div className="flex items-center gap-2">
                <span className="text-slate-500 font-medium">Stock:</span>
                <input
                  type="number"
                  value={item.stock}
                  onChange={(e) => updateStock(item.id, e.target.value)}
                  className="w-14 px-1.5 py-0.5 bg-slate-50 border border-slate-200 rounded font-black text-navy text-xs"
                />
                <span className="text-[10px] text-slate-400">units</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Add Custom Item Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white w-full max-w-sm rounded-3xl p-5 shadow-2xl space-y-4">
            <h3 className="text-base font-black text-navy">Add Custom Kirana Item</h3>

            <form onSubmit={handleAddItem} className="space-y-3">
              <div>
                <label className="text-[11px] font-bold text-slate-600 block mb-1">Item Name</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Loose Jaggery 1kg"
                  value={newItemName}
                  onChange={(e) => setNewItemName(e.target.value)}
                  className="w-full p-2.5 bg-slate-50 border rounded-xl text-xs font-semibold text-navy"
                />
              </div>

              <div className="flex gap-2">
                <div className="flex-1">
                  <label className="text-[11px] font-bold text-slate-600 block mb-1">Price (₹)</label>
                  <input
                    type="number"
                    required
                    placeholder="65"
                    value={newItemPrice}
                    onChange={(e) => setNewItemPrice(e.target.value)}
                    className="w-full p-2.5 bg-slate-50 border rounded-xl text-xs font-semibold text-navy"
                  />
                </div>
                <div className="flex-1">
                  <label className="text-[11px] font-bold text-slate-600 block mb-1">Stock Qty</label>
                  <input
                    type="number"
                    placeholder="20"
                    value={newItemStock}
                    onChange={(e) => setNewItemStock(e.target.value)}
                    className="w-full p-2.5 bg-slate-50 border rounded-xl text-xs font-semibold text-navy"
                  />
                </div>
              </div>

              <div className="flex gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="flex-1 py-3 bg-slate-200 text-slate-700 font-bold text-xs rounded-xl"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 py-3 bg-mint text-navy font-black text-xs rounded-xl shadow"
                >
                  Save Item
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
