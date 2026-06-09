import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http'; // 1. Import HttpClient
import { Observable } from 'rxjs'; // 2. Import Observable
import { Book } from '../models/book.model'; // 3. Import our Book model

@Injectable({
  providedIn: 'root'
})
export class BookService {
  
  // 4. Set your C# API's base URL
  //    (Change this if your C# app runs on a different port!)
  private apiUrl = 'https://localhost:7123'; 

  // 5. Inject the HttpClient in the constructor
  constructor(private http: HttpClient) { }

  // 6. Create a method to get all books
  //    This returns an "Observable" (a stream) of a Book array
  getAllBooks(): Observable<Book[]> {
    // This calls your "GetBooks" method in BooksController
    return this.http.get<Book[]>(`${this.apiUrl}/Books`);
  }

  // --- We can add the other methods later ---

  // getBookById(id: number): Observable<Book> { ... }
  // addBook(book: Book): Observable<Book> { ... }
  // updateBook(id: number, book: Book): Observable<Book> { ... }
  // deleteBook(id: number): Observable<any> { ... }
}