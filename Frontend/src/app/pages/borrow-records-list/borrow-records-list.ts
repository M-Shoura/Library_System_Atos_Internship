// In: app/pages/borrow-records-list/borrow-records-list.ts

import { Component, OnInit } from '@angular/core';
import { CommonModule, DatePipe } from '@angular/common';
import { BorrowService } from '../../services/borrow.service';
import { BorrowRecordDetail } from '../../models/borrow.model';
import { Observable } from 'rxjs'; // <-- remove 'of'
import { NotificationService } from '../../services/notification';

@Component({
  selector: 'app-borrow-records-list',
  standalone: true,
  imports: [CommonModule, DatePipe],
  templateUrl: './borrow-records-list.html',
  styleUrls: ['./borrow-records-list.css']
})
export class BorrowRecordsListComponent implements OnInit {

  public records: BorrowRecordDetail[] = [];
  public isLoading: boolean = false;
  
  // --- 1. ADD NEW PROPERTIES ---
  public currentPage: number = 1;
  public pageSize: number = 10;
  public searchTerm: string = '';
  public isLastPage: boolean = false;

  constructor(
    private borrowService: BorrowService,
    private notificationService: NotificationService
    ) { }

  ngOnInit(): void {
    this.loadRecords();
  }

  // --- 2. UPDATE 'loadRecords' ---
  loadRecords(): void {
    this.isLoading = true;
    this.borrowService.getAllBorrowRecords(this.currentPage, this.pageSize, this.searchTerm).subscribe(
      (data) => {
        this.records = data;
        this.isLoading = false;
        this.isLastPage = data.length < this.pageSize;
      },
      (err: any) => {
        this.isLoading = false;
        this.notificationService.showLocalToast("Error: Could not load records.");
      }
    );
  }

  // --- 3. ADD NEW METHODS ---
  onSearch(term: string): void {
    this.searchTerm = term;
    this.currentPage = 1;
    this.loadRecords();
  }

  onNext(): void {
    if (this.isLastPage) return;
    this.currentPage++;
    this.loadRecords();
  }

  onPrevious(): void {
    if (this.currentPage === 1) return;
    this.currentPage--;
    this.loadRecords();
  }
  
  onReturnBook(recordId: number): void {
    if (confirm('Are you sure you want to mark this book as returned?')) {
      this.borrowService.returnBook(recordId).subscribe({
        next: () => {
          this.notificationService.showLocalToast('Book returned successfully!');
          this.loadRecords();
        },
        error: (err: any) => {
          const errorMsg = err.error?.message || err.error || 'Failed to return book.';
          this.notificationService.showLocalToast(`Error: ${errorMsg}`);
        }
      });
    }
  }
}