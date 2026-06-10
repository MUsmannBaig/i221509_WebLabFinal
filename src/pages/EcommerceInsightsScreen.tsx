import React, { useMemo } from 'react';
import { useDashboard } from '../context/DashboardContext';
import { PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Smartphone, Monitor, Tablet } from 'lucide-react';

export const EcommerceInsightsScreen: React.FC = () => {
  const { activeTimelineFilter } = useDashboard();

  const deviceData = [
    { name: 'Mobile', value: 55, icon: Smartphone, color: 'var(--accent-primary)' },
    { name: 'Desktop', value: 35, icon: Monitor, color: 'var(--accent-secondary)' },
    { name: 'Tablet', value: 10, icon: Tablet, color: 'var(--accent-success)' },
  ];

  const categoryData = useMemo(() => {
    // Generate some mock category data that scales slightly with timeline
    const multiplier = activeTimelineFilter === '7 Days' ? 1 : activeTimelineFilter === '30 Days' ? 3 : 8;
    return [
      { name: 'Electronics', revenue: 12500 * multiplier },
      { name: 'Fashion', revenue: 8400 * multiplier },
      { name: 'Home & Living', revenue: 6200 * multiplier },
      { name: 'Sports', revenue: 4100 * multiplier },
      { name: 'Toys', revenue: 3800 * multiplier },
    ];
  }, [activeTimelineFilter]);

  const daysLabel = activeTimelineFilter === '7 Days' ? '7 days' : activeTimelineFilter === '30 Days' ? '30 days' : 'all time';

  return (
    <div>
      <div style={{ marginBottom: '24px' }}>
        <h1>Ecommerce Insights</h1>
        <p style={{ color: 'var(--accent-primary)', fontWeight: 500 }}>
          Displaying insights optimized for the last {daysLabel}.
        </p>
      </div>

      <div className="grid-cols-2">
        {/* Device Segmentation */}
        <div className="glass-card">
          <h3 style={{ marginBottom: '16px' }}>Device Segmentation</h3>
          <div style={{ display: 'flex', height: '300px' }}>
            <div style={{ flex: 1 }}>
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={deviceData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={80}
                    paddingAngle={5}
                    dataKey="value"
                    stroke="none"
                  >
                    {deviceData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip contentStyle={{ background: 'var(--bg-main)', border: '1px solid var(--border-color)', borderRadius: '8px' }} />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: '16px' }}>
              {deviceData.map(device => (
                <div key={device.name} style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <div style={{ background: `${device.color}22`, color: device.color, padding: '8px', borderRadius: '8px' }}>
                    <device.icon size={20} />
                  </div>
                  <div>
                    <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>{device.name}</p>
                    <h4 style={{ margin: 0 }}>{device.value}%</h4>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Categories Performance */}
        <div className="glass-card">
          <h3 style={{ marginBottom: '16px' }}>Categories Performance</h3>
          <div style={{ height: '300px' }}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={categoryData} layout="vertical" margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border-color)" horizontal={true} vertical={false} />
                <XAxis type="number" stroke="var(--text-muted)" />
                <YAxis dataKey="name" type="category" stroke="var(--text-muted)" width={100} />
                <Tooltip contentStyle={{ background: 'var(--bg-main)', border: '1px solid var(--border-color)', borderRadius: '8px' }} cursor={{ fill: 'rgba(255,255,255,0.05)' }} />
                <Bar dataKey="revenue" fill="var(--accent-secondary)" radius={[0, 4, 4, 0]} barSize={20} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};
