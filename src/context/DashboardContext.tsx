import React, { createContext, useContext, useState, useEffect, type ReactNode } from 'react';

export type Product = {
  id: number;
  title: string;
  description: string;
  price: number;
  category: string;
  stock: number;
  thumbnail: string;
};

export type TimelineFilter = '7 Days' | '30 Days' | 'All Time';
export type LogisticsFilter = 'All' | 'Delayed';

interface DashboardContextType {
  activeTimelineFilter: TimelineFilter;
  setTimelineFilter: (filter: TimelineFilter) => void;
  logisticsFilter: LogisticsFilter;
  setLogisticsFilter: (filter: LogisticsFilter) => void;
  products: Product[];
  isLoading: boolean;
  error: string | null;
  fetchProducts: (query?: string) => Promise<void>;
  addProduct: (product: Omit<Product, 'id'>) => Promise<void>;
  updateProduct: (id: number, product: Partial<Product>) => Promise<void>;
  deleteProduct: (id: number) => Promise<void>;
}

const DashboardContext = createContext<DashboardContextType | undefined>(undefined);

export const DashboardProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [activeTimelineFilter, setTimelineFilter] = useState<TimelineFilter>('7 Days');
  const [logisticsFilter, setLogisticsFilter] = useState<LogisticsFilter>('All');
  const [products, setProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchProducts = async (query?: string) => {
    setIsLoading(true);
    setError(null);
    try {
      const url = query 
        ? `https://dummyjson.com/products/search?q=${query}`
        : 'https://dummyjson.com/products?limit=7';
      const response = await fetch(url);
      if (!response.ok) throw new Error('Failed to fetch products');
      const data = await response.json();
      setProducts(data.products || []);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  const addProduct = async (product: Omit<Product, 'id'>) => {
    setIsLoading(true);
    try {
      const response = await fetch('https://dummyjson.com/products/add', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(product)
      });
      if (!response.ok) throw new Error('Failed to add product');
      const data = await response.json();
      // DummyJSON mock API just returns the added item, it doesn't persist globally. 
      // We manually update state.
      setProducts(prev => [data, ...prev]);
    } catch (err: any) {
      setError(err.message);
      throw err;
    } finally {
      setIsLoading(false);
    }
  };

  const updateProduct = async (id: number, product: Partial<Product>) => {
    setIsLoading(true);
    try {
      const response = await fetch(`https://dummyjson.com/products/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(product)
      });
      if (!response.ok) throw new Error('Failed to update product');
      const data = await response.json();
      setProducts(prev => prev.map(p => p.id === id ? { ...p, ...data } : p));
    } catch (err: any) {
      setError(err.message);
      throw err;
    } finally {
      setIsLoading(false);
    }
  };

  const deleteProduct = async (id: number) => {
    setIsLoading(true);
    try {
      const response = await fetch(`https://dummyjson.com/products/${id}`, {
        method: 'DELETE',
      });
      if (!response.ok) throw new Error('Failed to delete product');
      setProducts(prev => prev.filter(p => p.id !== id));
    } catch (err: any) {
      setError(err.message);
      throw err;
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  return (
    <DashboardContext.Provider value={{
      activeTimelineFilter, setTimelineFilter,
      logisticsFilter, setLogisticsFilter,
      products, isLoading, error,
      fetchProducts, addProduct, updateProduct, deleteProduct
    }}>
      {children}
    </DashboardContext.Provider>
  );
};

export const useDashboard = () => {
  const context = useContext(DashboardContext);
  if (context === undefined) {
    throw new Error('useDashboard must be used within a DashboardProvider');
  }
  return context;
};
