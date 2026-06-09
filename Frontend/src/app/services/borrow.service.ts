// In: app/services/borrow.service.ts

import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { BorrowRecordDTO, BorrowRecordDetail } from '../models/borrow.model';

@Injectable({
  providedIn: 'root'
})
export class BorrowService {
  private apiUrl = 'https://localhost:7282'; 

  constructor(private http: HttpClient) { }

  borrowBook(dto: BorrowRecordDTO): Observable<any> {
    return this.http.post(`${this.apiUrl}/Borrow`, dto);
  }

  returnBookByUser(dto: BorrowRecordDTO): Observable<any> {
    return this.http.put(`${this.apiUrl}/Return`, dto);
  }

  returnBook(recordId: number): Observable<any> {
    return this.http.put(`${this.apiUrl}/BorrowReturn/Return/${recordId}`, null);
  }

  getAllBorrowRecords(pageNumber: number, pageSize: number, searchTerm: string = ""): Observable<BorrowRecordDetail[]> {
    let params = new HttpParams()
      .set('pageNumber', pageNumber.toString())
      .set('pageSize', pageSize.toString())
      .set('searchTerm', searchTerm);
      
    return this.http.get<BorrowRecordDetail[]>(`${this.apiUrl}/BorrowReturn/All`, { params: params });
  }
  
  getMyBorrows(pageNumber: number, pageSize: number, searchTerm: string = ""): Observable<BorrowRecordDetail[]> {
    let params = new HttpParams()
      .set('pageNumber', pageNumber.toString())
      .set('pageSize', pageSize.toString())
      .set('searchTerm', searchTerm);

    return this.http.get<BorrowRecordDetail[]>(`${this.apiUrl}/BorrowReturn/my-borrows`, { params: params });
  }
}
