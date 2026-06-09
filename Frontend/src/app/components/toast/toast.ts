// In: app/components/toast/toast.ts

import { Component, OnDestroy, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Subscription, merge } from 'rxjs'; // 1. Import 'merge'
import { NotificationService } from '../../services/notification';

@Component({
  selector: 'app-toast',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './toast.html',
  styleUrls: ['./toast.css']
})
export class ToastComponent implements OnInit, OnDestroy {
  public message: string | null = null;
  private messageSubscription!: Subscription;
  private timer: any;

  constructor(private notificationService: NotificationService) { }

  ngOnInit(): void {
    // --- 2. MERGE BOTH OBSERVABLES ---
    // This combines SignalR messages AND local toasts into one stream
    // to show in the toast component.
    const allMessages$ = merge(
      this.notificationService.signalRMessage$,
      this.notificationService.localToast$
    );
    // --- END OF MERGE ---

    this.messageSubscription = allMessages$.subscribe(
      (message) => {
        this.message = message;
        if (this.timer) {
          clearTimeout(this.timer);
        }
        this.timer = setTimeout(() => {
          this.message = null;
        }, 5000);
      }
    );
  }

  ngOnDestroy(): void {
    if (this.messageSubscription) {
      this.messageSubscription.unsubscribe();
    }
    if (this.timer) {
      clearTimeout(this.timer);
    }
  }

  closeToast(): void {
    this.message = null;
    if (this.timer) {
      clearTimeout(this.timer);
    }
  }
}