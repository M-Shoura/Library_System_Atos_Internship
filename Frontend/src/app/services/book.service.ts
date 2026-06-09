// In: app/services/book.service.ts

import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Book } from '../models/book.model'; // Import our Book model

@Injectable({
  providedIn: 'root'
})
export class BookService {
  
  private apiUrl = 'https://localhost:7282'; // Your C# API URL

  constructor(private http: HttpClient) { }

  // This is the function we will use for search and pagination
  getAllBooks(pageNumber: number, pageSize: number, title: string = ''): Observable<Book[]> {
    
    let params = new HttpParams()
      .set('pageNumber', pageNumber.toString())
      .set('pageSize', pageSize.toString())
      .set('title', title);

    return this.http.get<Book[]>(`${this.apiUrl}/Books`, { params: params });
  }

  // This calls your C# [HttpGet("{id}")] endpoint
  getBook(id: number): Observable<Book> {
    return this.http.get<Book>(`${this.apiUrl}/Books/${id}`);
  }

  // This calls your C# [HttpPost] endpoint
  addBook(bookData: { title: string, author: string, publishedYear: number, description?: string }): Observable<Book> {
    
    const newBook = {
      ...bookData,
      isAvailable: true
    };

    return this.http.post<Book>(`${this.apiUrl}/Books`, newBook);
  }
  
  // This calls your C# [HttpPut("{id}")] endpoint
  updateBook(id: number, bookData: Book): Observable<any> {
    return this.http.put(`${this.apiUrl}/Books/${id}`, bookData);
  }

  // This calls your C# [HttpDelete("{id}")] endpoint
  deleteBook(id: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/Books/${id}`);
  } 
}