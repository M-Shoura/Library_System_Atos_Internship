// In: app/pages/book-details/book-details.ts

import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
// --- 1. IMPORT 'Observable' AND 'Subscription' ---
import { Observable, switchMap, Subscription } from 'rxjs'; 
import { Book } from '../../models/book.model';
import { BookService } from '../../services/book.service';
// --- 2. IMPORT THE 'BookStatusUpdate' INTERFACE ---
import { NotificationService, BookStatusUpdate } from '../../services/notification'; 
import { AuthService } from '../../services/auth';
import { BorrowService } from '../../services/borrow.service';

@Component({
  selector: 'app-book-details',
  standalone: true,
  imports: [CommonModule, RouterModule], 
  templateUrl: './book-details.html',
  styleUrls: ['./book-details.css']
})
export class BookDetailsComponent implements OnInit, OnDestroy {

  // --- 3. THIS PROPERTY WAS MISSING ---
  public book$!: Observable<Book>; 
  // --- END OF FIX ---
  
  public book: Book | null = null;
  public isAdmin: boolean = false;
  public isMember: boolean = false;
  public errorMessage: string | null = null;
  public successMessage: string | null = null;

  private loginStatusSub!: Subscription;
  private bookStatusSub!: Subscription;

  constructor(
    private route: ActivatedRoute,
    private router: Router, 
    private bookService: BookService,
    private notificationService: NotificationService,
    private authService: AuthService,
    private borrowService: BorrowService
  ) { }

  ngOnInit(): void {
    this.loginStatusSub = this.authService.isLoggedIn$.subscribe(isLoggedIn => {
      this.isAdmin = isLoggedIn ? this.authService.isAdmin() : false;
      this.isMember = isLoggedIn ? this.authService.isMember() : false;
    });

    // This gets the book from the URL
    this.book$ = this.route.params.pipe(
      switchMap(params => this.bookService.getBook(+params['id']))
    );

    // This line (and the 'book' parameter) is now fixed
    this.book$.subscribe(book => {
      this.book = book;
    });

    // --- 4. THIS IS THE OTHER FIX ---
    // We give 'update' its correct type: BookStatusUpdate
    this.bookStatusSub = this.notificationService.bookStatus$.subscribe((update: BookStatusUpdate) => {
      if (this.book && this.book.id === update.bookId) {
        this.book.isAvailable = update.isAvailable;
      }
    });
  }

  ngOnDestroy(): void {
    if (this.loginStatusSub) {
      this.loginStatusSub.unsubscribe();
    }
    if (this.bookStatusSub) {
      this.bookStatusSub.unsubscribe();
    }
  }

  // ... (onBorrow and onDelete methods are fine) ...
  onBorrow(): void {
    this.errorMessage = null;
    this.successMessage = null;
    
    if (this.book) { 
      const dto = {
        bookId: this.book.id
      };
      
      this.borrowService.borrowBook(dto).subscribe({
        next: () => {
          this.notificationService.showLocalToast('Book borrowed successfully!');
          this.successMessage = 'Book borrowed successfully!';
          if(this.book) {
            this.book.isAvailable = false;
          }
        },
        error: (err: any) => { // Added 'any' type here too
          const errorMsg = err.error?.message || err.error || 'Failed to borrow book.';
          this.notificationService.showLocalToast(`Error: ${errorMsg}`);
          this.errorMessage = errorMsg;
        }
      });

    } else if (!this.book) {
      this.errorMessage = "Book details not loaded.";
    }
  }

  onDelete(): void {
    if (this.book) {
      if (confirm(`Are you sure you want to delete the book "${this.book.title}"?`)) {
        this.bookService.deleteBook(this.book.id).subscribe({
          next: () => {
            this.notificationService.showLocalToast('Book deleted successfully!');
            this.router.navigate(['/books']); 
          },
          error: (err: any) => { // Added 'any' type here
            const errorMsg = err.error?.message || 'Failed to delete book.';
            this.notificationService.showLocalToast(`Error: ${errorMsg}`);
          }
        });
      }
    } else {
      console.error('Cannot delete: Book data is not loaded yet.');
      this.notificationService.showLocalToast('Error: Book data not loaded.');
    }
  }
}
