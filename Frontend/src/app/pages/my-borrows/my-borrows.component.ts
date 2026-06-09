// In: app/pages/my-borrows/my-borrows.component.ts

import { Component, OnInit } from '@angular/core';
import { CommonModule, DatePipe } from '@angular/common';
import { BorrowService } from '../../services/borrow.service';
import { BorrowRecordDetail } from '../../models/borrow.model';
import { Observable } from 'rxjs'; // <-- remove 'of'
import { NotificationService } from '../../services/notification';
import { AuthService } from '../../services/auth';
import { BorrowRecordDTO } from '../../models/borrow.model';

@Component({
  selector: 'app-my-borrows',
  standalone: true,
  imports: [CommonModule, DatePipe],
  templateUrl: './my-borrows.component.html',
  styleUrls: ['./my-borrows.component.css']
})
export class MyBorrowsComponent implements OnInit {

  public records: BorrowRecordDetail[] = [];
  public isLoading: boolean = false;
  
  // --- 1. ADD NEW PROPERTIES ---
  public currentPage: number = 1;
  public pageSize: number = 10;
  public searchTerm: string = '';
  public isLastPage: boolean = false;

  constructor(
    private borrowService: BorrowService,
    private notificationService: NotificationService,
    private authService: AuthService
  ) { }

  ngOnInit(): void {
    this.loadMyRecords();
  }

  // --- 2. UPDATE 'loadMyRecords' ---
  loadMyRecords(): void {
    this.isLoading = true;
    this.borrowService.getMyBorrows(this.currentPage, this.pageSize, this.searchTerm).subscribe(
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
    this.loadMyRecords();
  }

  onNext(): void {
    if (this.isLastPage) return;
    this.currentPage++;
    this.loadMyRecords();
  }

  onPrevious(): void {
    if (this.currentPage === 1) return;
    this.currentPage--;
    this.loadMyRecords();
  }
  
  onReturnBook(record: BorrowRecordDetail): void {
    const dto: BorrowRecordDTO = {
      bookId: record.bookId
    };

    if (confirm(`Are you sure you want to return '${record.bookTitle}'?`)) {
      this.borrowService.returnBookByUser(dto).subscribe({
        next: () => {
          this.notificationService.showLocalToast('Book returned successfully!');
          this.loadMyRecords();
        },
        error: (err: any) => {
          const errorMsg = err.error?.message || err.error || 'Failed to return book.';
          this.notificationService.showLocalToast(`Error: ${errorMsg}`);
        }
      });
    }
  }
}
