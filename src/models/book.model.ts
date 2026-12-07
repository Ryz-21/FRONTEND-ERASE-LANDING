export type BookTone = 'red' | 'ink' | 'paper';

export interface ShelfBook {
  title: string;
  author: string;
  tone: BookTone;
}

export interface FeaturedBook extends ShelfBook {
  genre: string;
}
