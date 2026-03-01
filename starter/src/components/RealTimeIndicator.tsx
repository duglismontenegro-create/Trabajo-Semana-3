import React, { useEffect, useState } from 'react';
import { fetchRealTimeSales } from '../utils/api';

export const RealTimeIndicator: React.FC = () => {
  const [ventasNuevas, setVentasNuevas] = useState(0);
  const [timestamp, setTimestamp] = useState('');

  useEffect(() => {
    const updateData = async () => {
      const data = await fetchRealTimeSales();
      setVentasNuevas(prev => prev + data);
      setTimestamp(new Date().toLocaleTimeString());
    };

    updateData(); // Llamada inicial
    const intervalId = setInterval(updateData, 5000); // Polling cada 5 seg

    return () => clearInterval(intervalId); // Cleanup vital
  }, []);

  return (
    <div className="real-time-box">
      <h4>⚡ Ventas en Vivo</h4>
      <p>Nuevos boletos: <strong>{ventasNuevas}</strong></p>
      <small>Última sincronización: {timestamp}</small>
    </div>
  );
};