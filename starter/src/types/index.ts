
export interface ObraCultural {
  id: number;
  titulo: string;
  artista: string;
  tipo: 'Teatro' | 'Pintura' | 'Exposición';
  precio: number;
  imagen: string;
}