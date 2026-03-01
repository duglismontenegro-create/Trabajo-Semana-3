
import { ObraCultural, StatsCultura } from '../types';

const delay = (ms: number) => new Promise(res => setTimeout(res, ms));

export const fetchObras = async (signal: AbortSignal): Promise<ObraCultural[]> => {
  await delay(1000);
  return [
    { id: 1, titulo: "Mago de Oz", artista: "Teatro Real", tipo: 'Teatro', precio: 45, imagen: "🎭" },
    { id: 2, titulo: "Noche Estrellada", artista: "Van Gogh", tipo: 'Pintura', precio: 120, imagen: "🎨" }
  ];
};

export const fetchStats = async (): Promise<StatsCultura> => {
  await delay(500);
  return { boletosVendidos: 1250, obrasEnCartelera: 8, aforoActual: 75 };
};

export const fetchRealTimeSales = async (): Promise<number> => {
  return Math.floor(Math.random() * 5);
};