// In: app/services/auth.ts

import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap, BehaviorSubject } from 'rxjs';
import { Router } from '@angular/router';

// This interface matches the DTO your C# LoginDTO expects
interface LoginRequest {
  email: string;
  password: string;
}

// This interface matches the UserDTO your C# code returns
interface AuthResponse {
  token: string;
  displayName: string;
  email: string;
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  // Use your C# port
  private apiUrl = 'https://localhost:7282'; 
  private tokenKey = 'library_auth_token'; // Key for localStorage

  private isLoggedInSubject = new BehaviorSubject<boolean>(this.isLoggedIn());
  public isLoggedIn$ = this.isLoggedInSubject.asObservable();

  constructor(private http: HttpClient, private router: Router) { }

  login(request: LoginRequest): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(`${this.apiUrl}/auth/login`, request)
      .pipe(
        tap(response => {
          this.saveToken(response.token);
          this.isLoggedInSubject.next(true); // Tell the app "we are logged in"
        })
      );
  }

  register(request: any): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(`${this.apiUrl}/auth/register`, request);
  }

  logout(): void {
    localStorage.removeItem(this.tokenKey);
    this.isLoggedInSubject.next(false); // Tell the app "we are logged out"
    this.router.navigate(['/login']);
  }

  saveToken(token: string): void {
    localStorage.setItem(this.tokenKey, token);
  }

  getToken(): string | null {
    return localStorage.getItem(this.tokenKey);
  }

  isLoggedIn(): boolean {
    return this.getToken() !== null;
  }

  // --- HELPER FUNCTIONS ---

  // Decodes the JWT token
  private getDecodedToken(): any {
    const token = this.getToken();
    if (!token) {
      return null;
    }
    try {
      // This parses the payload part of the token
      return JSON.parse(atob(token.split('.')[1]));
    } catch (e) {
      return null;
    }
  }

  // --- THIS IS THE FIX ---
  // Gets the user's role from the token
  public getUserRole(): string | null {
    const payload = this.getDecodedToken();
    if (!payload) {
      return null;
    }
    
    // We must use the full claim name from your token
    return payload['http://schemas.microsoft.com/ws/2008/06/identity/claims/role'] || null;
  }
  // --- END OF FIX ---

  // Gets the user's Member ID (the 'int') from the token
  public getLoggedInMemberId(): number | null {
    const payload = this.getDecodedToken();
    if (!payload) {
      return null;
    }
    
    const memberId = payload.MemberId;
    
    if (!memberId) {
      console.error("COULD NOT FIND 'MemberId' CLAIM IN TOKEN.");
      return null;
    }
    return +memberId; 
  }

  // --- ROLE CHECKS ---
  // These will now work correctly

  // Checks if the user is an Admin
  public isAdmin(): boolean {
    return this.getUserRole() === 'Admin';
  }

  // Checks if the user is a "User"
  public isMember(): boolean {
    return this.getUserRole() === 'User';
  }
}