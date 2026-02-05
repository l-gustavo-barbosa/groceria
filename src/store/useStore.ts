import { create } from 'zustand'
import { persist, createJSONStorage } from 'zustand/middleware'
import { AppState, GroceryItem, HistoryLog } from '@/types'

export const useStore = create<AppState>()(
    persist(
        (set, get) => ({
            items: [],
            history: [],

            addItem: (name: string, quantity: number) => {
                const newItem: GroceryItem = {
                    id: crypto.randomUUID(),
                    name,
                    targetQuantity: quantity,
                    currentPrice: 0,
                    isChecked: false,
                };
                set((state) => ({ items: [...state.items, newItem] }));
            },

            removeItem: (id: string) => {
                set((state) => ({
                    items: state.items.filter((item) => item.id !== id),
                }));
            },

            updateItem: (id: string, updates: Partial<GroceryItem>) => {
                set((state) => ({
                    items: state.items.map((item) =>
                        item.id === id ? { ...item, ...updates } : item
                    ),
                }));
            },

            toggleItem: (id: string) => {
                set((state) => ({
                    items: state.items.map((item) =>
                        item.id === id ? { ...item, isChecked: !item.isChecked } : item
                    ),
                }));
            },

            setPrice: (id: string, price: number) => {
                set((state) => ({
                    items: state.items.map((item) =>
                        item.id === id ? { ...item, currentPrice: price } : item
                    )
                }))
            },

            finalizeTrip: () => {
                const { items, history } = get();
                if (items.length === 0) return;

                const totalCost = items.reduce(
                    (sum, item) => sum + (item.currentPrice * item.targetQuantity),
                    0
                );

                const newLog: HistoryLog = {
                    id: crypto.randomUUID(),
                    date: new Date().toISOString(),
                    totalCost,
                    itemCount: items.length,
                    items: [...items],
                };

                set({
                    history: [newLog, ...history], // Prepend new log
                    items: [], // Clear active list
                });
            },
        }),
        {
            name: 'grocery-companion-storage',
            storage: createJSONStorage(() => localStorage),
        }
    )
);
