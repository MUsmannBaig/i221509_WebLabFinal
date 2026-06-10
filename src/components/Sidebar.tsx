import React from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, Package, PlusCircle, PieChart, Truck } from 'lucide-react';

export const Sidebar: React.FC = () => {
  return (
    <aside style={{ width: '250px', background: 'var(--bg-sidebar)', borderRight: '1px solid var(--border-color)', display: 'flex', flexDirection: 'column' }}>
      <div style={{ padding: '24px', display: 'flex', alignItems: 'center', gap: '12px' }}>
        <div style={{ width: '32px', height: '32px', borderRadius: '8px', background: 'linear-gradient(135deg, var(--accent-primary), var(--accent-secondary))' }}></div>
        <h2 style={{ margin: 0, fontSize: '1.25rem', letterSpacing: '-0.5px' }}>Nexus Admin</h2>
      </div>
      <nav style={{ padding: '16px', display: 'flex', flexDirection: 'column', gap: '8px', flex: 1 }}>
        <NavLink to="/" end style={({isActive}) => ({
          display: 'flex', alignItems: 'center', gap: '12px', padding: '12px 16px', borderRadius: '8px',
          background: isActive ? 'rgba(59, 130, 246, 0.1)' : 'transparent',
          color: isActive ? 'var(--accent-primary)' : 'var(--text-muted)'
        })}>
          <LayoutDashboard size={20} />
          <span style={{ fontWeight: 500 }}>Analytics</span>
        </NavLink>
        
        <NavLink to="/products" end style={({isActive}) => ({
          display: 'flex', alignItems: 'center', gap: '12px', padding: '12px 16px', borderRadius: '8px',
          background: isActive ? 'rgba(59, 130, 246, 0.1)' : 'transparent',
          color: isActive ? 'var(--accent-primary)' : 'var(--text-muted)'
        })}>
          <Package size={20} />
          <span style={{ fontWeight: 500 }}>Products</span>
        </NavLink>

        <NavLink to="/products/add" style={({isActive}) => ({
          display: 'flex', alignItems: 'center', gap: '12px', padding: '12px 16px', borderRadius: '8px',
          background: isActive ? 'rgba(59, 130, 246, 0.1)' : 'transparent',
          color: isActive ? 'var(--accent-primary)' : 'var(--text-muted)'
        })}>
          <PlusCircle size={20} />
          <span style={{ fontWeight: 500 }}>Add Product</span>
        </NavLink>

        <NavLink to="/ecommerce" style={({isActive}) => ({
          display: 'flex', alignItems: 'center', gap: '12px', padding: '12px 16px', borderRadius: '8px',
          background: isActive ? 'rgba(59, 130, 246, 0.1)' : 'transparent',
          color: isActive ? 'var(--accent-primary)' : 'var(--text-muted)'
        })}>
          <PieChart size={20} />
          <span style={{ fontWeight: 500 }}>Ecommerce Insights</span>
        </NavLink>

        <NavLink to="/logistics" style={({isActive}) => ({
          display: 'flex', alignItems: 'center', gap: '12px', padding: '12px 16px', borderRadius: '8px',
          background: isActive ? 'rgba(59, 130, 246, 0.1)' : 'transparent',
          color: isActive ? 'var(--accent-primary)' : 'var(--text-muted)'
        })}>
          <Truck size={20} />
          <span style={{ fontWeight: 500 }}>Logistics</span>
        </NavLink>
      </nav>
    </aside>
  );
};
