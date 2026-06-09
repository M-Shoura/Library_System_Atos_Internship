import { HttpHandlerFn, HttpInterceptorFn, HttpRequest } from '@angular/common/http';
import { inject } from '@angular/core';
import { AuthService } from '../services/auth'; // <-- CORRECT

// This is the new "functional interceptor"
export const authInterceptor: HttpInterceptorFn = (
  req: HttpRequest<any>, 
  next: HttpHandlerFn
) => {
  
  // We "inject" the service inside the function
  const authService = inject(AuthService);
  const token = authService.getToken();

  if (token) {
    // If a token exists, clone the request and add the auth header
    const clonedReq = req.clone({
      headers: req.headers.set('Authorization', `Bearer ${token}`)
    });
    return next(clonedReq);
  }

  // If no token, pass the original request
  return next(req);
};