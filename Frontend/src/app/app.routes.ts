// In: app.routes.ts

import { Routes } from '@angular/router';
import { BookListComponent } from './pages/book-list/book-list';
import { BookFormComponent } from './pages/book-form/book-form';
import { LoginComponent } from './pages/login/login';
import { RegisterComponent } from './pages/register/register';
import { authGuard } from './guards/auth.guard'; 
import { LandingComponent } from './pages/landing/landing';
import { BookDetailsComponent } from './pages/book-details/book-details';
import { BorrowRecordsListComponent } from './pages/borrow-records-list/borrow-records-list';

// --- 1. FIX THE IMPORT PATH ---
// Changed from 'my-borrows.component' to just 'my-borrows'
import { MyBorrowsComponent } from './pages/my-borrows/my-borrows.component';


// --- 2. ADD THE 'ABOUT US' IMPORT ---
// Import from 'about-us.ts' (or whatever your .ts file is named)
import { AboutUsComponent } from './pages/about-us/about-us';


export const routes: Routes = [
  // Public routes
  { path: '', component: LandingComponent },
  { path: 'login', component: LoginComponent },
  { path: 'register', component: RegisterComponent },

  // --- 3. ADD THE 'ABOUT US' ROUTE ---
  { 
    path: 'about-us', 
    component: AboutUsComponent 
    // This can be public or private, I'll leave it public
  },

  // Protected routes
  { path: 'books/new', component: BookFormComponent, canActivate: [authGuard] },
  { path: 'books/edit/:id', component: BookFormComponent, canActivate: [authGuard] },
  { path: 'books/:id', component: BookDetailsComponent, canActivate: [authGuard] },
  { path: 'books', component: BookListComponent, canActivate: [authGuard] },
  
  { 
    path: 'borrow-records', // Admin page
    component: BorrowRecordsListComponent, 
    canActivate: [authGuard]
  },

  {
    path: 'my-borrows', // User page
    component: MyBorrowsComponent,
    canActivate: [authGuard]
  },

  // Redirect routes
  { path: '', redirectTo: '/books', pathMatch: 'full' },
  { path: '**', redirectTo: '/books' }
];