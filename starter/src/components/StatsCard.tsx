import React, { useEffect, useState } from 'react';
import { fetchStats } from '../utils/api';
import { StatsCultura } from '../types';

export const StatsCard: React.FC = () => {
  const [stats, setStats] = useState<StatsCultura | null>(null);

  // Efecto para cargar estadísticas generales
  useEffect(() => {
    const loadStats = async () => {
      const data = await fetchStats();
      setStats(data);
    };
    loadStats();
  }, []); // Se ejecuta solo al montar

  return (
    <div className="stats-container">
      <div className="stat-card">
        <h3>🎟️ Boletos</h3>
        <p>{stats ? `${stats.boletosVendidos} vendidos` : 'Cargando...'}</p>
      </div>
      <div className="stat-card">
        <h3>🎭 Cartelera</h3>
        <p>{stats ? `${stats.obrasEnCartelera} obras` : 'Cargando...'}</p>
      </div>
      <div className="stat-card">
        <h3>👥 Aforo Sala</h3>
        <p>{stats ? `${stats.aforoActual}% ocupado` : 'Cargando...'}</p>
      </div>
    </div>
  );
};