// In: app/pages/book-list/book-list.ts

import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { BookService } from '../../services/book.service';
import { Book } from '../../models/book.model';
import { RouterModule } from '@angular/router';
import { NotificationService } from '../../services/notification';
import { Subscription } from 'rxjs';
import { AuthService } from '../../services/auth';

@Component({
  selector: 'app-book-list',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './book-list.html',
  styleUrls: ['./book-list.css']
})
export class BookListComponent implements OnInit, OnDestroy {
  public books: Book[] = [];
  public isAdmin: boolean = false;
  
  // --- 1. ADD NEW PROPERTIES FOR PAGINATION/SEARCH ---
  public isLoading: boolean = false;
  public currentPage: number = 1;
  public pageSize: number = 8; // Show 8 books per page
  public searchTerm: string = '';
  public isLastPage: boolean = false;
  // --- END OF NEW PROPERTIES ---

  private loginStatusSub!: Subscription;
  private bookStatusSub!: Subscription;

  constructor(
    private bookService: BookService,
    private notificationService: NotificationService,
    private authService: AuthService
  ) { }

  ngOnInit(): void {
    this.loadBooks(); // Load initial page

    this.loginStatusSub = this.authService.isLoggedIn$.subscribe(isLoggedIn => {
      this.isAdmin = isLoggedIn ? this.authService.isAdmin() : false;
    });

    this.bookStatusSub = this.notificationService.bookStatus$.subscribe(update => {
      const bookToUpdate = this.books.find(b => b.id === update.bookId);
      if (bookToUpdate) {
        bookToUpdate.isAvailable = update.isAvailable;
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

  // --- 2. UPDATE 'loadBooks' TO USE NEW PROPERTIES ---
  loadBooks(): void {
    this.isLoading = true;
    this.bookService.getAllBooks(this.currentPage, this.pageSize, this.searchTerm).subscribe(
      (data: Book[]) => {
        this.books = data;
        this.isLoading = false;
        // If we get fewer books than the page size, we're on the last page
        this.isLastPage = data.length < this.pageSize;
      },
      (error) => {
        console.error('Error fetching books:', error);
        this.isLoading = false;
      }
    );
  }

  // --- 3. ADD NEW METHODS FOR SEARCH & PAGINATION ---
  
  /** Called when user presses Enter or clicks Search */
  onSearch(term: string): void {
    this.searchTerm = term;
    this.currentPage = 1; // Reset to first page
    this.loadBooks();
  }

  /** Called when user clicks "Next" */
  onNext(): void {
    if (this.isLastPage) return; // Don't go past last page
    
    this.currentPage++;
    this.loadBooks();
  }

  /** Called when user clicks "Previous" */
  onPrevious(): void {
    if (this.currentPage === 1) return; // Can't go before page 1
    
    this.currentPage--;
    this.loadBooks();
  }
}