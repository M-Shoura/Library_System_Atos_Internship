// In: app/pages/book-form/book-form.ts

import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterModule, ActivatedRoute } from '@angular/router';
import { BookService } from '../../services/book.service';
import { NotificationService } from '../../services/notification';
import { Book } from '../../models/book.model';

// --- 1. THIS IS THE FIX ---
// Changed 'of' to 'from'
import { Observable, switchMap, Observer } from 'rxjs';
// --- END OF FIX ---

@Component({
  selector: 'app-book-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterModule],
  templateUrl: './book-form.html',
  styleUrls: ['./book-form.css']
})
export class BookFormComponent implements OnInit {

  public bookForm: FormGroup;
  public pageTitle: string = 'Add New Book';
  public isEditMode: boolean = false;
  private bookId: number | null = null;

  constructor(
    private fb: FormBuilder,
    private bookService: BookService,
    private notificationService: NotificationService,
    private router: Router,
    private route: ActivatedRoute
  ) {
    this.bookForm = this.fb.group({
      title: ['', Validators.required],
      author: ['', Validators.required],
      publishedYear: [2000, [Validators.required, Validators.min(1000)]],
      genre: [''], 
      description: [''], 
      isAvailable: [true]
    });
  }

  ngOnInit(): void {
    this.route.params.pipe(
      // --- 2. THIS IS THE FIX ---
      // Added 'any' type to 'params'
      switchMap((params: any) => {
        if (params['id']) {
          this.isEditMode = true;
          this.pageTitle = 'Edit Book';
          this.bookId = +params['id'];
          return this.bookService.getBook(this.bookId);
        }
        return new Observable<Book | null>((obs: Observer<Book | null>) => obs.next(null));
      })
    ).subscribe(book => {
      if (book) {
        this.bookForm.patchValue(book);
      }
    });
  }

  onSubmit(): void {
    if (this.bookForm.invalid) {
      this.bookForm.markAllAsTouched();
      return;
    }

    const formValue = this.bookForm.value;

    if (this.isEditMode && this.bookId) {
      // --- UPDATE BOOK LOGIC ---
      this.bookService.updateBook(this.bookId, formValue).subscribe({
        next: () => {
          this.notificationService.showLocalToast('Book updated successfully!');
          this.router.navigate(['/books']);
        },
        error: (err: any) => {
          this.notificationService.showLocalToast(`Error: ${err.error?.message || 'Failed to update book'}`);
        }
      });
    } else {
      // --- ADD NEW BOOK LOGIC ---
      this.bookService.addBook(formValue).subscribe({
        next: (newBook: Book) => {
          this.notificationService.showLocalToast('Book added successfully!');
          this.router.navigate(['/books']);
        },
        error: (err: any) => {
          this.notificationService.showLocalToast(`Error: ${err.error?.message || 'Failed to add book'}`);
        }
      });
    }
  }
}