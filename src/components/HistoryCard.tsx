'use client';

import { HistoryLog } from '@/types';
import { Calendar, DollarSign, List, ChevronDown, ChevronUp } from 'lucide-react';
import { useState } from 'react';

export default function HistoryCard({ log }: { log: HistoryLog }) {
    const [expanded, setExpanded] = useState(false);

    const dateStr = new Date(log.date).toLocaleDateString(undefined, {
        weekday: 'short',
        month: 'short',
        day: 'numeric',
        hour: 'numeric',
        minute: '2-digit'
    });

    return (
        <div className="bg-white p-4 rounded-xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow">
            <div
                className="flex justify-between items-center cursor-pointer"
                onClick={() => setExpanded(!expanded)}
            >
                <div className="space-y-1">
                    <div className="flex items-center gap-2 text-slate-500 text-sm font-medium">
                        <Calendar className="w-4 h-4" />
                        {dateStr}
                    </div>
                    <div className="flex items-center gap-4">
                        <div className="flex items-center gap-1 font-bold text-slate-800 text-lg">
                            <DollarSign className="w-5 h-5 text-green-600" />
                            {log.totalCost.toFixed(2)}
                        </div>
                        <div className="flex items-center gap-1 text-slate-600 text-sm">
                            <List className="w-4 h-4" />
                            {log.itemCount} items
                        </div>
                    </div>
                </div>

                <div className="text-slate-400">
                    {expanded ? <ChevronUp /> : <ChevronDown />}
                </div>
            </div>

            {expanded && (
                <div className="mt-4 pt-4 border-t border-slate-100 space-y-2 animate-in slide-in-from-top-2 duration-200">
                    {log.items.map((item) => (
                        <div key={item.id} className="flex justify-between text-sm py-1">
                            <span className="text-slate-700">{item.name} <span className="text-slate-400">×{item.targetQuantity}</span></span>
                            <span className="font-mono text-slate-600">${item.currentPrice.toFixed(2)}</span>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}
