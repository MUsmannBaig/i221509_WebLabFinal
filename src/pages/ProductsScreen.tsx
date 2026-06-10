import React, { useState, useEffect } from 'react';
import { useDashboard, type Product } from '../context/DashboardContext';
import { Search, Edit, Trash2, X, Save } from 'lucide-react';

export const ProductsScreen: React.FC = () => {
  const { products, isLoading, fetchProducts, updateProduct, deleteProduct } = useDashboard();
  const [searchQuery, setSearchQuery] = useState('');
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);

  useEffect(() => {
    fetchProducts();
  }, []);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    fetchProducts(searchQuery);
  };

  const handleEditSave = async () => {
    if (editingProduct) {
      await updateProduct(editingProduct.id, editingProduct);
      setEditingProduct(null);
    }
  };

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
        <div>
          <h1>Products</h1>
          <p style={{ color: 'var(--text-muted)' }}>Manage your product catalog</p>
        </div>
        
        <form onSubmit={handleSearch} style={{ display: 'flex', gap: '8px' }}>
          <div style={{ position: 'relative' }}>
            <Search size={18} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
            <input 
              type="text" 
              placeholder="Search products..." 
              className="form-control"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              style={{ paddingLeft: '40px', width: '250px' }} 
            />
          </div>
          <button type="submit" className="btn btn-primary">Search</button>
        </form>
      </div>

      {isLoading && products.length === 0 ? (
        <p>Loading products...</p>
      ) : (
        <div className="grid-cols-4">
          {products.map(product => (
            <div key={product.id} className="glass-card" style={{ display: 'flex', flexDirection: 'column', padding: '16px' }}>
              <div style={{ height: '150px', borderRadius: '8px', background: 'rgba(255,255,255,0.05)', marginBottom: '16px', overflow: 'hidden' }}>
                <img src={product.thumbnail} alt={product.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              </div>
              <h4 style={{ marginBottom: '8px', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{product.title}</h4>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
                <span style={{ fontSize: '1.1rem', fontWeight: 600, color: 'var(--accent-primary)' }}>${product.price}</span>
                <span className={`badge ${product.stock > 50 ? 'badge-success' : 'badge-warning'}`}>{product.stock} left</span>
              </div>
              <div style={{ display: 'flex', gap: '8px', marginTop: 'auto' }}>
                <button className="btn btn-secondary" style={{ flex: 1 }} onClick={() => setEditingProduct(product)}>
                  <Edit size={16} /> Edit
                </button>
                <button className="btn btn-danger" style={{ padding: '10px' }} onClick={() => deleteProduct(product.id)}>
                  <Trash2 size={16} />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Edit Modal */}
      {editingProduct && (
        <div className="modal-overlay">
          <div className="modal-content animate-fade-in">
            <div className="modal-header">
              <h3 style={{ margin: 0 }}>Edit Product</h3>
              <button className="btn-icon" onClick={() => setEditingProduct(null)}>
                <X size={20} />
              </button>
            </div>
            <div className="modal-body">
              <div className="form-group">
                <label className="form-label">Title</label>
                <input 
                  type="text" 
                  className="form-control" 
                  value={editingProduct.title}
                  onChange={(e) => setEditingProduct({...editingProduct, title: e.target.value})}
                />
              </div>
              <div className="grid-cols-2">
                <div className="form-group">
                  <label className="form-label">Price ($)</label>
                  <input 
                    type="number" 
                    className="form-control" 
                    value={editingProduct.price}
                    onChange={(e) => setEditingProduct({...editingProduct, price: Number(e.target.value)})}
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Stock</label>
                  <input 
                    type="number" 
                    className="form-control" 
                    value={editingProduct.stock}
                    onChange={(e) => setEditingProduct({...editingProduct, stock: Number(e.target.value)})}
                  />
                </div>
              </div>
              <div className="form-group">
                <label className="form-label">Category</label>
                <input 
                  type="text" 
                  className="form-control" 
                  value={editingProduct.category}
                  onChange={(e) => setEditingProduct({...editingProduct, category: e.target.value})}
                />
              </div>
              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '12px', marginTop: '24px' }}>
                <button className="btn btn-secondary" onClick={() => setEditingProduct(null)}>Cancel</button>
                <button className="btn btn-primary" onClick={handleEditSave} disabled={isLoading}>
                  <Save size={16} /> Save Changes
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
