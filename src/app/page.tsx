'use client';

import { useState, useEffect } from 'react';
import { useStore } from '@/store/useStore';
import ShoppingHeader from '@/components/ShoppingHeader';
import GroceryItemRow from '@/components/GroceryItemRow';
import { GroceryItem } from '@/types';
import { X, Save, History as HistoryIcon } from 'lucide-react';
import Link from 'next/link';

export default function Home() {
    const { items, addItem, updateItem, finalizeTrip } = useStore();
    const [query, setQuery] = useState('');
    const [isAddOpen, setIsAddOpen] = useState(false);
    const [editingId, setEditingId] = useState<string | null>(null);

    // Form State
    const [formName, setFormName] = useState('');
    const [formQty, setFormQty] = useState(1);

    // Hydration check
    const [hydrated, setHydrated] = useState(false);
    useEffect(() => { setHydrated(true) }, []);

    if (!hydrated) {
        return <div className="flex items-center justify-center min-h-screen text-slate-400">Loading Grocery Companion...</div>;
    }

    const filteredItems = items.filter((item) =>
        item.name.toLowerCase().includes(query.toLowerCase())
    );

    const openAdd = () => {
        setEditingId(null);
        setFormName('');
        setFormQty(1);
        setIsAddOpen(true);
    };

    const openEdit = (item: GroceryItem) => {
        setEditingId(item.id);
        setFormName(item.name);
        setFormQty(item.targetQuantity);
        setIsAddOpen(true);
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!formName.trim()) return;

        if (editingId) {
            updateItem(editingId, { name: formName, targetQuantity: formQty });
        } else {
            addItem(formName, formQty);
        }
        setIsAddOpen(false);
    };

    const handleFinalize = () => {
        if (confirm('Are you sure you want to finalize this trip? This will clear the current list and save it to history.')) {
            finalizeTrip();
        }
    };

    return (
        <main className="min-h-screen bg-white pb-24 relative sm:max-w-md sm:mx-auto sm:border-x sm:border-slate-200 shadow-xl">
            <ShoppingHeader
                onSearch={setQuery}
                onAddClick={openAdd}
            />

            {/* List Area */}
            <div className="divide-y divide-slate-100">
                {filteredItems.length === 0 ? (
                    <div className="text-center py-20 px-4 text-slate-400">
                        {query ? 'No items match your search.' : 'Your list is empty. Add items to start planning!'}
                    </div>
                ) : (
                    filteredItems.map((item) => (
                        <GroceryItemRow
                            key={item.id}
                            item={item}
                            onEdit={openEdit}
                        />
                    ))
                )}
            </div>

            {/* Floating Actions / Bottom Bar */}
            <div className="fixed bottom-6 left-0 right-0 px-4 flex justify-center gap-3 sm:absolute sm:bottom-6">
                {/* History Link (Small) */}
                <Link href="/history" className="bg-slate-800 text-white p-4 rounded-full shadow-lg active:scale-95 transition-transform" aria-label="History">
                    <HistoryIcon className="w-6 h-6" />
                </Link>

                {/* Finalize Button (Main) */}
                {items.length > 0 && (
                    <button
                        onClick={handleFinalize}
                        className="flex-1 max-w-xs bg-green-600 text-white font-bold py-4 px-6 rounded-full shadow-lg flex items-center justify-center gap-2 active:scale-95 transition-transform"
                    >
                        <Save className="w-5 h-5" />
                        Finalize Trip
                    </button>
                )}
            </div>

            {/* Add/Edit Modal (Overlay) */}
            {isAddOpen && (
                <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/50 backdrop-blur-sm p-4 animate-in fade-in duration-200">
                    <div className="bg-white w-full max-w-sm rounded-2xl p-6 shadow-2xl animate-in slide-in-from-bottom-10 duration-300">
                        <div className="flex justify-between items-center mb-4">
                            <h2 className="text-xl font-bold text-slate-800">
                                {editingId ? 'Edit Item' : 'Add Item'}
                            </h2>
                            <button onClick={() => setIsAddOpen(false)} className="p-2 bg-slate-100 rounded-full hover:bg-slate-200">
                                <X className="w-5 h-5" />
                            </button>
                        </div>

                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-slate-600 mb-1">Item Name</label>
                                <input
                                    autoFocus
                                    type="text"
                                    className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-green-500 outline-none"
                                    placeholder="e.g., Avocados"
                                    value={formName}
                                    onChange={(e) => setFormName(e.target.value)}
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-slate-600 mb-1">Quantity</label>
                                <div className="flex items-center gap-4">
                                    <button
                                        type="button"
                                        onClick={() => setFormQty(Math.max(1, formQty - 1))}
                                        className="w-12 h-12 rounded-xl bg-slate-100 flex items-center justify-center text-xl font-bold active:bg-slate-200"
                                    >
                                        -
                                    </button>
                                    <div className="flex-1 text-center font-bold text-2xl text-slate-800">
                                        {formQty}
                                    </div>
                                    <button
                                        type="button"
                                        onClick={() => setFormQty(formQty + 1)}
                                        className="w-12 h-12 rounded-xl bg-slate-100 flex items-center justify-center text-xl font-bold active:bg-slate-200"
                                    >
                                        +
                                    </button>
                                </div>
                            </div>

                            <button
                                type="submit"
                                className="w-full bg-green-600 text-white font-bold py-4 rounded-xl mt-4 active:scale-95 transition-transform"
                            >
                                {editingId ? 'Save Changes' : 'Add to List'}
                            </button>
                        </form>
                    </div>
                </div>
            )}
        </main>
    );
}
