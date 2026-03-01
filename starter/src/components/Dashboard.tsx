// src/components/Dashboard.tsx
import React from 'react';
import { ItemList } from './ItemList';
import { StatsCard } from './StatsCard';
import { RealTimeIndicator } from './RealTimeIndicator';

export const Dashboard: React.FC = () => {
  return (
    <div className="dashboard-container">
      <h1>🏛️ Gestión Cultural v3.0</h1>
      <RealTimeIndicator />
      <hr />
      <StatsCard />
      <ItemList />
    </div>
  );
};