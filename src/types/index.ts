export interface GroceryItem {
  id: string;
  name: string;
  targetQuantity: number;
  currentPrice: number; // defaulted to 0
  isChecked: boolean;
  category?: string;
}

export interface HistoryLog {
  id: string;
  date: string; // ISO String
  totalCost: number;
  itemCount: number;
  items: GroceryItem[];
}

export interface AppState {
  // State
  items: GroceryItem[];
  history: HistoryLog[];
  
  // Actions
  addItem: (name: string, qty: number) => void;
  removeItem: (id: string) => void;
  updateItem: (id: string, updates: Partial<GroceryItem>) => void;
  toggleItem: (id: string) => void;
  setPrice: (id: string, price: number) => void;
  finalizeTrip: () => void;
}
