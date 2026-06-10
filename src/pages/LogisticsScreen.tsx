import React, { useMemo } from 'react';
import { useDashboard } from '../context/DashboardContext';
import { Package, AlertTriangle, CheckCircle, Clock } from 'lucide-react';

const mockLogisticsData = [
  { id: 'TRK-9821', destination: 'New York, USA', status: 'In Transit', expectedDate: '2026-06-12', isDelayed: false },
  { id: 'TRK-9822', destination: 'London, UK', status: 'Delayed', expectedDate: '2026-06-15', isDelayed: true },
  { id: 'TRK-9823', destination: 'Tokyo, Japan', status: 'Delivered', expectedDate: '2026-06-08', isDelayed: false },
  { id: 'TRK-9824', destination: 'Sydney, AUS', status: 'In Transit', expectedDate: '2026-06-14', isDelayed: false },
  { id: 'TRK-9825', destination: 'Berlin, DE', status: 'Delayed', expectedDate: '2026-06-18', isDelayed: true },
];

export const LogisticsScreen: React.FC = () => {
  const { logisticsFilter, setLogisticsFilter } = useDashboard();

  const filteredData = useMemo(() => {
    if (logisticsFilter === 'Delayed') {
      return mockLogisticsData.filter(item => item.isDelayed);
    }
    return mockLogisticsData;
  }, [logisticsFilter]);

  const delayedCount = mockLogisticsData.filter(item => item.isDelayed).length;

  return (
    <div>
      <div style={{ marginBottom: '24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h1>Logistics & Tracking</h1>
          <p style={{ color: 'var(--text-muted)' }}>Monitor global shipments and tracking matrix.</p>
        </div>
        <div style={{ display: 'flex', gap: '8px' }}>
          <button 
            className={`btn ${logisticsFilter === 'All' ? 'btn-primary' : 'btn-secondary'}`}
            onClick={() => setLogisticsFilter('All')}
          >
            All Shipments
          </button>
          <button 
            className={`btn ${logisticsFilter === 'Delayed' ? 'btn-danger' : 'btn-secondary'}`}
            onClick={() => setLogisticsFilter('Delayed')}
          >
            Delayed Only
          </button>
        </div>
      </div>

      {/* KPI Indicators */}
      <div className="grid-cols-4" style={{ marginBottom: '24px' }}>
        <div className="glass-card" style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <div style={{ width: '48px', height: '48px', borderRadius: '12px', background: 'rgba(59, 130, 246, 0.1)', color: 'var(--accent-primary)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Package size={24} />
          </div>
          <div>
            <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)', marginBottom: '4px' }}>Total Active</p>
            <h3 style={{ fontSize: '1.5rem', margin: 0 }}>{mockLogisticsData.length}</h3>
          </div>
        </div>

        <div 
          className="glass-card" 
          style={{ display: 'flex', alignItems: 'center', gap: '16px', cursor: 'pointer', border: logisticsFilter === 'Delayed' ? '1px solid var(--accent-danger)' : '1px solid var(--glass-border)', transition: 'all var(--transition-fast)' }}
          onClick={() => setLogisticsFilter('Delayed')}
        >
          <div style={{ width: '48px', height: '48px', borderRadius: '12px', background: 'rgba(239, 68, 68, 0.1)', color: 'var(--accent-danger)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <AlertTriangle size={24} />
          </div>
          <div>
            <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)', marginBottom: '4px' }}>Delayed Shipments</p>
            <h3 style={{ fontSize: '1.5rem', margin: 0, color: 'var(--accent-danger)' }}>{delayedCount}</h3>
          </div>
        </div>
      </div>

      {/* Tracking Matrix Table */}
      <div className="glass-card">
        <h3 style={{ marginBottom: '16px' }}>Tracking Matrix</h3>
        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>Tracking ID</th>
                <th>Destination</th>
                <th>Status</th>
                <th>Expected Date</th>
              </tr>
            </thead>
            <tbody>
              {filteredData.map(item => (
                <tr key={item.id}>
                  <td style={{ fontWeight: 500, color: 'var(--text-main)' }}>{item.id}</td>
                  <td>{item.destination}</td>
                  <td>
                    <span className={`badge ${item.status === 'Delivered' ? 'badge-success' : item.isDelayed ? 'badge-danger' : 'badge-primary'}`}>
                      {item.status === 'Delivered' && <CheckCircle size={12} style={{ marginRight: '4px', display: 'inline', verticalAlign: 'middle' }} />}
                      {item.isDelayed && <AlertTriangle size={12} style={{ marginRight: '4px', display: 'inline', verticalAlign: 'middle' }} />}
                      {!item.isDelayed && item.status !== 'Delivered' && <Clock size={12} style={{ marginRight: '4px', display: 'inline', verticalAlign: 'middle' }} />}
                      {item.status}
                    </span>
                  </td>
                  <td>{item.expectedDate}</td>
                </tr>
              ))}
              {filteredData.length === 0 && (
                <tr>
                  <td colSpan={4} style={{ textAlign: 'center', color: 'var(--text-muted)' }}>No shipments found.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
