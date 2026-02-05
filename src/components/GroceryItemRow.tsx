'use client';

import { GroceryItem } from '@/types';
import { useStore } from '@/store/useStore';
import { Trash2, Check, Edit2 } from 'lucide-react';
import { useState } from 'react';

interface GroceryItemRowProps {
    item: GroceryItem;
    onEdit: (item: GroceryItem) => void;
}

export default function GroceryItemRow({ item, onEdit }: GroceryItemRowProps) {
    const { toggleItem, removeItem, setPrice } = useStore();

    return (
        <div className={`
      group flex items-center gap-3 p-4 border-b border-slate-100 transition-colors
      ${item.isChecked ? 'bg-slate-50' : 'bg-white'}
    `}>
            {/* Checkbox (Large Hit Area) */}
            <button
                onClick={() => toggleItem(item.id)}
                className={`
          flex-shrink-0 w-8 h-8 rounded-full border-2 flex items-center justify-center transition-all
          ${item.isChecked
                        ? 'bg-green-500 border-green-500 text-white'
                        : 'border-slate-300 text-transparent hover:border-green-400'}
        `}
            >
                <Check className="w-5 h-5" strokeWidth={3} />
            </button>

            {/* Content */}
            <div className="flex-1 min-w-0">
                <div className={`font-medium text-lg leading-tight truncate ${item.isChecked ? 'text-slate-400 line-through' : 'text-slate-800'}`}>
                    {item.name}
                </div>
                <div className="text-sm text-slate-500">
                    Qty: {item.targetQuantity}
                </div>
            </div>

            {/* Price Input */}
            <div className="w-20">
                <input
                    type="number"
                    placeholder="0.00"
                    value={item.currentPrice || ''}
                    onChange={(e) => setPrice(item.id, parseFloat(e.target.value) || 0)}
                    className="w-full text-right p-2 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 text-sm font-mono"
                    onClick={(e) => e.stopPropagation()}
                />
            </div>

            {/* Actions (visible on hover or swipe - simplified to always visible/edit mode for MVP) 
          For mobile, keeping them simple. Maybe an Edit button that opens modal?
          Or just Edit/Delete icons?
      */}
            <div className="flex gap-1 ml-1">
                <button
                    onClick={() => onEdit(item)}
                    className="p-2 text-slate-400 hover:text-blue-500 active:text-blue-600"
                >
                    <Edit2 className="w-5 h-5" />
                </button>
                <button
                    onClick={() => removeItem(item.id)}
                    className="p-2 text-slate-400 hover:text-red-500 active:text-red-600"
                >
                    <Trash2 className="w-5 h-5" />
                </button>
            </div>
        </div>
    );
}
