import type { ShelfBook } from '../models/book.model';

// Los títulos y autores son contenido bibliográfico, no etiquetas de interfaz.
export const shelfBooks: ShelfBook[] = [
  { title: 'El mapa de las cosas pequeñas', author: 'Clara Monte', tone: 'paper' },
  { title: 'La casa de las mareas', author: 'Inés Vidal', tone: 'ink' },
  { title: 'Todo lo que florece', author: 'Leo Aranda', tone: 'red' },
];

export const featuredBooks: ShelfBook[] = [
  { title: 'El jardín de los días lentos', author: 'Sofía Robles', tone: 'red' },
  { title: 'Cuando vuelva la luz', author: 'Martín Serra', tone: 'ink' },
  { title: 'Manual para perderse', author: 'Amaia Costa', tone: 'paper' },
  { title: 'La teoría del abrazo', author: 'Nora Beltrán', tone: 'red' },
];
