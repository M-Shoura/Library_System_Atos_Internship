// In: app/components/navbar/navbar.ts

import { Component, OnDestroy, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { Observable, Subscription } from 'rxjs';
import { AuthService } from '../../services/auth';
import { NotificationService } from '../../services/notification';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './navbar.html',
  styleUrls: ['./navbar.css'] // Make sure this line is here
})
export class NavbarComponent implements OnInit, OnDestroy {
  public isLoggedIn$!: Observable<boolean>;
  public isAdmin: boolean = false;
  public isMember: boolean = false; // "User" role

  // --- 1. ADD THIS PROPERTY ---
  public logoText: string = "Library"; // Default text

  public notifications: string[] = [];
  public unreadCount: number = 0;
  public showNotificationDropdown: boolean = false;
  
  private notificationSub!: Subscription;
  private loginStatusSub!: Subscription;

  constructor(
    private authService: AuthService,
    private notificationService: NotificationService
  ) { }

  ngOnInit(): void {
    this.isLoggedIn$ = this.authService.isLoggedIn$;

    this.loginStatusSub = this.isLoggedIn$.subscribe(isLoggedIn => {
      if (isLoggedIn) {
        this.isAdmin = this.authService.isAdmin();
        this.isMember = this.authService.isMember(); // This checks for "User"
        
        // --- 2. ADD THIS LOGIC ---
        // Set the logo text based on role
        if (this.isAdmin) {
          this.logoText = "Library Admin";
        } else if (this.isMember) {
          this.logoText = "Library User";
        }
        // --- END OF NEW LOGIC ---

        this.notificationService.startConnection();
      } else {
        this.isAdmin = false;
        this.isMember = false;
        this.logoText = "Library"; // Reset on logout
        this.notificationService.stopConnection();
      }
    });

    // This subscribes the bell icon to real-time messages
    this.notificationSub = this.notificationService.signalRMessage$.subscribe(message => {
      this.notifications.unshift(message);
      this.unreadCount++;
    });
  }

  ngOnDestroy(): void {
    if (this.notificationSub) {
      this.notificationSub.unsubscribe();
    }
    if (this.loginStatusSub) {
      this.loginStatusSub.unsubscribe();
    }
    this.notificationService.stopConnection(); 
  }

  onLogout(): void {
    this.authService.logout();
  }

  toggleNotificationDropdown(): void {
    this.showNotificationDropdown = !this.showNotificationDropdown;
    if (this.showNotificationDropdown) {
      this.unreadCount = 0;
    }
  }

  clearNotifications(): void {
    this.notifications = [];
    this.unreadCount = 0;
    this.showNotificationDropdown = false;
  }
}