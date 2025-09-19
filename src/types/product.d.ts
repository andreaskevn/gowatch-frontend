export interface Product {
  movie_id: number;
  title: string;
  description: string;
  poster_url: string;
//   genre: string;
  price?: number; // kalau ada harga
}