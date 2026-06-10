import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useDashboard } from '../context/DashboardContext';
import { Plus, ArrowLeft } from 'lucide-react';

export const AddProductScreen: React.FC = () => {
  const { addProduct, isLoading } = useDashboard();
  const navigate = useNavigate();
  
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    price: 0,
    category: '',
    stock: 0,
    thumbnail: 'https://cdn.dummyjson.com/product-images/1/thumbnail.jpg'
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await addProduct(formData);
    navigate('/products');
  };

  return (
    <div>
      <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '24px' }}>
        <button className="btn-icon" onClick={() => navigate('/products')}>
          <ArrowLeft size={24} />
        </button>
        <div>
          <h1 style={{ margin: 0 }}>Add New Product</h1>
          <p style={{ color: 'var(--text-muted)' }}>Fill in the details to add a product to the catalog</p>
        </div>
      </div>

      <div className="glass-card" style={{ maxWidth: '800px' }}>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label">Product Title</label>
            <input 
              required
              type="text" 
              className="form-control" 
              placeholder="e.g. iPhone 14 Pro"
              value={formData.title}
              onChange={(e) => setFormData({...formData, title: e.target.value})}
            />
          </div>
          
          <div className="form-group">
            <label className="form-label">Description</label>
            <textarea 
              required
              className="form-control" 
              rows={4}
              placeholder="Product description..."
              value={formData.description}
              onChange={(e) => setFormData({...formData, description: e.target.value})}
            />
          </div>

          <div className="grid-cols-3">
            <div className="form-group">
              <label className="form-label">Price ($)</label>
              <input 
                required
                type="number" 
                min="0"
                step="0.01"
                className="form-control" 
                value={formData.price}
                onChange={(e) => setFormData({...formData, price: Number(e.target.value)})}
              />
            </div>
            <div className="form-group">
              <label className="form-label">Stock</label>
              <input 
                required
                type="number" 
                min="0"
                className="form-control" 
                value={formData.stock}
                onChange={(e) => setFormData({...formData, stock: Number(e.target.value)})}
              />
            </div>
            <div className="form-group">
              <label className="form-label">Category</label>
              <input 
                required
                type="text" 
                className="form-control" 
                placeholder="e.g. smartphones"
                value={formData.category}
                onChange={(e) => setFormData({...formData, category: e.target.value})}
              />
            </div>
          </div>

          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '12px', marginTop: '32px' }}>
            <button type="button" className="btn btn-secondary" onClick={() => navigate('/products')}>Cancel</button>
            <button type="submit" className="btn btn-primary" disabled={isLoading}>
              <Plus size={16} /> {isLoading ? 'Adding...' : 'Add Product'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
