import React from 'react';
import { useDashboard, type TimelineFilter } from '../context/DashboardContext';
import { Bell, Search, User } from 'lucide-react';

export const TopBar: React.FC = () => {
  const { activeTimelineFilter, setTimelineFilter } = useDashboard();

  return (
    <header style={{ 
      height: '70px', 
      background: 'var(--bg-main)', 
      borderBottom: '1px solid var(--border-color)', 
      display: 'flex', 
      alignItems: 'center', 
      justifyContent: 'space-between', 
      padding: '0 24px',
      flexShrink: 0
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '16px', width: '300px' }}>
        <div style={{ position: 'relative', width: '100%' }}>
          <Search size={18} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
          <input 
            type="text" 
            placeholder="Search..." 
            className="form-control" 
            style={{ paddingLeft: '40px', background: 'rgba(255,255,255,0.03)', borderRadius: '20px' }} 
          />
        </div>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: '24px' }}>
        <div style={{ display: 'flex', alignItems: 'center', background: 'rgba(255,255,255,0.05)', borderRadius: '8px', padding: '4px' }}>
          {(['7 Days', '30 Days', 'All Time'] as TimelineFilter[]).map(filter => (
            <button
              key={filter}
              onClick={() => setTimelineFilter(filter)}
              style={{
                padding: '6px 12px',
                border: 'none',
                borderRadius: '6px',
                background: activeTimelineFilter === filter ? 'var(--bg-card)' : 'transparent',
                color: activeTimelineFilter === filter ? 'var(--text-main)' : 'var(--text-muted)',
                cursor: 'pointer',
                fontWeight: activeTimelineFilter === filter ? 600 : 400,
                transition: 'all var(--transition-fast)'
              }}
            >
              {filter}
            </button>
          ))}
        </div>
        
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px', color: 'var(--text-muted)' }}>
          <Bell size={20} style={{ cursor: 'pointer' }} />
          <div style={{ width: '1px', height: '24px', background: 'var(--border-color)' }}></div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer' }}>
            <div style={{ width: '32px', height: '32px', borderRadius: '50%', background: 'var(--accent-primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white' }}>
              <User size={18} />
            </div>
            <span style={{ fontSize: '0.875rem', fontWeight: 500, color: 'var(--text-main)' }}>Admin</span>
          </div>
        </div>
      </div>
    </header>
  );
};
