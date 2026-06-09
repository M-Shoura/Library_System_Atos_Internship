// In: app/models/book.model.ts

// The 'export' keyword is what fixes your error
export interface Book {
  id: number;
  title: string;
  author: string;
  publishedYear: number;
  genre?: string;
  isAvailable: boolean;
  description?: string; // Make description optional
}
