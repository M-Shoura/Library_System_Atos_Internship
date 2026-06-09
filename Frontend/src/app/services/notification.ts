// In: app/services/notification.ts

import { Injectable, NgZone } from '@angular/core';
import * as signalR from '@microsoft/signalr';
import { Subject, merge } from 'rxjs';
import { AuthService } from './auth';

// --- 1. DEFINE THE NEW DATA SHAPE ---
export interface BookStatusUpdate {
  bookId: number;
  isAvailable: boolean;
}

@Injectable({
  providedIn: 'root'
})
export class NotificationService {
  private hubUrl = 'https://localhost:7282/borrowHub'; 
  private hubConnection?: signalR.HubConnection;
  private isStarting = false;

  // For notification messages (string)
  private signalRMessageSubject = new Subject<string>();
  public signalRMessage$ = this.signalRMessageSubject.asObservable();

  // For local toast messages (string)
  private localToastSubject = new Subject<string>();
  public localToast$ = this.localToastSubject.asObservable();

  // --- 2. ADD NEW SUBJECT FOR STATUS UPDATES ---
  private bookStatusSubject = new Subject<BookStatusUpdate>();
  public bookStatus$ = this.bookStatusSubject.asObservable();
  // --- END OF NEW SUBJECT ---


  constructor(
    private authService: AuthService,
    private zone: NgZone
    ) { }
  
  public showLocalToast(message: string): void {
    this.localToastSubject.next(message);
  }

  public startConnection(): void {
    if (this.isStarting || this.hubConnection?.state === signalR.HubConnectionState.Connected) {
      return;
    }
    
    this.hubConnection = new signalR.HubConnectionBuilder()
      .withUrl(this.hubUrl, {
        accessTokenFactory: () => {
          const token = this.authService.getToken();
          return token ? token : ""; 
        }
      })
      .withAutomaticReconnect()
      .build();

    // Register all event listeners BEFORE starting
    this.addBookBorrowedListener();
    this.addBookReturnedListener();
    this.addBookStatusListener(); // <-- 3. CALL THE NEW LISTENER

    this.isStarting = true;
    this.hubConnection
      .start()
      .then(() => {
        console.log('SignalR Connection started successfully.');
      })
      .catch(err => console.warn('SignalR connection skipped. Is the backend API running?', err))
      .finally(() => {
        this.isStarting = false;
      });
  }

  public stopConnection(): void {
    if (!this.hubConnection) {
      return;
    }

    this.hubConnection.stop()
      .catch(err => console.warn('Error while stopping SignalR connection:', err));
    this.hubConnection = undefined;
  }

  // Listens for "bookBorrowed"
  private addBookBorrowedListener(): void {
    this.hubConnection?.on('bookBorrowed', (message: string) => {
      this.zone.run(() => {
        console.log(">>>> SIGNALR: 'bookBorrowed' event RECEIVED: ", message);
        this.signalRMessageSubject.next(message);
      });
    });
  }

  // Listens for "bookReturned"
  private addBookReturnedListener(): void {
    this.hubConnection?.on('bookReturned', (message: string) => {
      this.zone.run(() => {
        console.log(">>>> SIGNALR: 'bookReturned' event RECEIVED: ", message);
        this.signalRMessageSubject.next(message);
      });
    });
  }

  // --- 4. ADD THE NEW LISTENER METHOD ---
  private addBookStatusListener(): void {
    // This listens for 'updateBookStatus' (camelCased from C#)
    this.hubConnection?.on('updateBookStatus', (data: BookStatusUpdate) => {
      this.zone.run(() => {
        console.log(">>>> SIGNALR: 'updateBookStatus' event RECEIVED: ", data);
        this.bookStatusSubject.next(data);
      });
    });
  }
  // --- END OF NEW METHOD ---
}
