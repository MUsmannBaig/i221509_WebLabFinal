import React, { useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { useDashboard } from '../context/DashboardContext';
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, ResponsiveContainer } from 'recharts';
import { Users, Eye, Activity, Clock } from 'lucide-react';

export const AnalyticsScreen: React.FC = () => {
  const { activeTimelineFilter, products, isLoading } = useDashboard();
  const navigate = useNavigate();

  // Mock data based on timeline filter
  const multiplier = activeTimelineFilter === '7 Days' ? 1 : activeTimelineFilter === '30 Days' ? 4 : 12;
  
  const kpiData = useMemo(() => [
    { title: 'Unique Visitors', value: (12450 * multiplier).toLocaleString(), change: '+12%', icon: Users, color: 'var(--accent-primary)' },
    { title: 'Total Pageviews', value: (45600 * multiplier).toLocaleString(), change: '+8%', icon: Eye, color: 'var(--accent-secondary)' },
    { title: 'Bounce Rate', value: '42.3%', change: '-2.1%', icon: Activity, color: 'var(--accent-success)' },
    { title: 'Visit Duration', value: '3m 45s', change: '+15s', icon: Clock, color: 'var(--accent-warning)' },
  ], [multiplier]);

  const chartData = useMemo(() => {
    const labels = activeTimelineFilter === '7 Days' ? ['Mon','Tue','Wed','Thu','Fri','Sat','Sun'] : 
                   activeTimelineFilter === '30 Days' ? Array.from({length:15}, (_,i)=>`Day ${i*2 + 1}`) :
                   ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
    
    return labels.map((label) => ({
      name: label,
      visits: Math.floor(Math.random() * 1000) + 500,
      sales: Math.floor(Math.random() * 500) + 200,
    }));
  }, [activeTimelineFilter]);

  return (
    <div>
      <h1>Analytics Dashboard</h1>
      <p style={{ color: 'var(--text-muted)', marginBottom: '24px' }}>Overview for {activeTimelineFilter}</p>

      {/* KPI Cards */}
      <div className="grid-cols-4" style={{ marginBottom: '24px' }}>
        {kpiData.map((kpi, i) => (
          <div key={i} className="glass-card" style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            <div style={{ width: '48px', height: '48px', borderRadius: '12px', background: `${kpi.color}22`, color: kpi.color, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <kpi.icon size={24} />
            </div>
            <div>
              <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)', marginBottom: '4px' }}>{kpi.title}</p>
              <h3 style={{ fontSize: '1.5rem', margin: 0 }}>{kpi.value}</h3>
              <span style={{ fontSize: '0.75rem', color: kpi.change.startsWith('+') ? 'var(--accent-success)' : 'var(--accent-danger)' }}>
                {kpi.change} vs last period
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Charts */}
      <div className="grid-cols-2" style={{ marginBottom: '24px' }}>
        <div className="glass-card">
          <h3 style={{ marginBottom: '16px' }}>Traffic Overview</h3>
          <div style={{ height: '300px' }}>
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border-color)" />
                <XAxis dataKey="name" stroke="var(--text-muted)" />
                <YAxis stroke="var(--text-muted)" />
                <RechartsTooltip contentStyle={{ background: 'var(--bg-main)', border: '1px solid var(--border-color)', borderRadius: '8px' }} />
                <Line type="monotone" dataKey="visits" stroke="var(--accent-primary)" strokeWidth={3} dot={{ r: 4, fill: 'var(--bg-main)', strokeWidth: 2 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
        <div className="glass-card">
          <h3 style={{ marginBottom: '16px' }}>Sales Performance</h3>
          <div style={{ height: '300px' }}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border-color)" />
                <XAxis dataKey="name" stroke="var(--text-muted)" />
                <YAxis stroke="var(--text-muted)" />
                <RechartsTooltip contentStyle={{ background: 'var(--bg-main)', border: '1px solid var(--border-color)', borderRadius: '8px' }} cursor={{ fill: 'rgba(255,255,255,0.05)' }} />
                <Bar dataKey="sales" fill="var(--accent-secondary)" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Recent Orders Table */}
      <div className="glass-card">
        <h3 style={{ marginBottom: '16px' }}>Recent Orders (Products)</h3>
        {isLoading && products.length === 0 ? <p>Loading data...</p> : (
          <div className="table-container">
            <table>
              <thead>
                <tr>
                  <th>Product Name</th>
                  <th>Category</th>
                  <th>Price</th>
                  <th>Stock</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {products.slice(0, 5).map(product => (
                  <tr key={product.id}>
                    <td 
                      style={{ cursor: 'pointer', color: 'var(--accent-primary)', fontWeight: 500 }}
                      onClick={() => navigate(`/products?selected=${product.id}`)}
                    >
                      {product.title}
                    </td>
                    <td><span className="badge badge-primary">{product.category}</span></td>
                    <td>${product.price}</td>
                    <td>
                      <span className={`badge ${product.stock > 50 ? 'badge-success' : 'badge-warning'}`}>
                        {product.stock} in stock
                      </span>
                    </td>
                    <td>
                      <button className="btn btn-secondary" onClick={() => navigate(`/products?selected=${product.id}`)}>
                        View Details
                      </button>
                    </td>
                  </tr>
                ))}
                {products.length === 0 && !isLoading && (
                  <tr>
                    <td colSpan={5} style={{ textAlign: 'center', color: 'var(--text-muted)' }}>No recent orders found.</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};
