'use client';

import { useState } from 'react';
import { useStore } from '@/store/useStore';
import { Plus, Search } from 'lucide-react';

export default function ShoppingHeader({
    onSearch,
    onAddClick
}: {
    onSearch: (query: string) => void;
    onAddClick: () => void;
}) {
    const items = useStore((state) => state.items);

    const totalCost = items.reduce(
        (sum, item) => sum + (item.currentPrice || 0) * item.targetQuantity,
        0
    );

    const totalItems = items.length;
    const checkedItems = items.filter((i) => i.isChecked).length;
    const progress = totalItems === 0 ? 0 : (checkedItems / totalItems) * 100;

    return (
        <div className="sticky top-0 z-50 bg-white border-b shadow-sm pb-2">
            <div className="p-4 space-y-3">
                {/* Top Row: Title & Total */}
                <div className="flex justify-between items-center">
                    <h1 className="text-xl font-bold text-slate-800">My Grocery</h1>
                    <div className="text-right">
                        <div className="text-2xl font-bold text-green-600">
                            ${totalCost.toFixed(2)}
                        </div>
                        <div className="text-xs text-slate-500">
                            {checkedItems}/{totalItems} items
                        </div>
                    </div>
                </div>

                {/* Progress Bar */}
                <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                    <div
                        className="h-full bg-green-500 transition-all duration-300"
                        style={{ width: `${progress}%` }}
                    />
                </div>

                {/* Controls: Search & Add */}
                <div className="flex gap-2">
                    <div className="relative flex-1">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
                        <input
                            type="text"
                            placeholder="Search items..."
                            className="w-full pl-9 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500"
                            onChange={(e) => onSearch(e.target.value)}
                        />
                    </div>
                    <button
                        onClick={onAddClick}
                        className="bg-green-600 text-white p-3 rounded-xl hover:bg-green-700 active:scale-95 transition-transform"
                        aria-label="Add Item"
                    >
                        <Plus className="w-6 h-6" />
                    </button>
                </div>
            </div>
        </div>
    );
}
