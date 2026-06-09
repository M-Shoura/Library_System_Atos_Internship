import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../services/auth';

export const authGuard: CanActivateFn = (route, state) => {
  
  const authService = inject(AuthService);
  const router = inject(Router);

  // Use the synchronous isLoggedIn() method from our service
  if (authService.isLoggedIn()) {
    // User is logged in, allow them to proceed
    return true;
  } else {
    // User is not logged in, redirect them to the /login page
    router.navigate(['/login']);
    return false;
  }
};