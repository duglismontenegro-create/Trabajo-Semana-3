
import React, { useEffect, useState } from 'react';
import { ObraCultural } from '../types'; 
import { fetchObras } from '../utils/api'; 

export const ItemList: React.FC = () => {

  const [obras, setObras] = useState<ObraCultural[]>([]); 
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const controller = new AbortController();

    const loadData = async () => {
      try {
        const data = await fetchObras(controller.signal);
        setObras(data);
      } catch (err: any) {
        if (err.name !== 'AbortError') {
          setError("Error al cargar cartelera");
        }
      } finally {
        setLoading(false);
      }
    };

    loadData();
    return () => controller.abort(); 
  }, []);

  if (loading) return <p>⌛ Cargando cartelera cultural...</p>;
  if (error) return <p>❌ {error}</p>;

return (
    <div className="grid">
      {obras.map((obra) => (
        <div key={obra.id} className="card">
          <span>{obra.imagen}</span>
          <h3>{obra.titulo}</h3>
          <p>{obra.artista}</p>
          <button>${obra.precio} - Comprar</button>
        </div>
      ))}
    </div>
  );
};