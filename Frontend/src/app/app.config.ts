import { ApplicationConfig, provideZoneChangeDetection } from '@angular/core';
import { provideRouter } from '@angular/router';
import { provideHttpClient, withInterceptors } from '@angular/common/http';

import { routes } from './app.routes';
import { authInterceptor } from './interceptors/auth.interceptor'; // <-- 1. Import the new FUNCTION

export const appConfig: ApplicationConfig = {
  providers: [
    provideZoneChangeDetection({ eventCoalescing: true }), // <-- 2. ADD THIS LINE
    provideRouter(routes),
    
    // --- 2. THIS IS NOW CORRECT ---
    // We provide HttpClient and pass our new function
    // in the withInterceptors array.
    provideHttpClient(withInterceptors([
      authInterceptor 
    ]))
  ]
};