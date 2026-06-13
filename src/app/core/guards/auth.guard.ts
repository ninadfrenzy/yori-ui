import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { Auth, user } from '@angular/fire/auth';
import { map, take, tap } from 'rxjs/operators';

export const authGuard: CanActivateFn = (route, state) => {
  const auth = inject(Auth);
  const router = inject(Router);

  // Pipe the user state stream to check if an active session exists
  return user(auth).pipe(
    take(1), // Take the initial emission to resolve the guard
    map((currentUser) => !!currentUser), // Convert user object to a clean boolean
    tap((isAuthenticated) => {
      if (!isAuthenticated) {
        // Access denied: Boot the visitor back to the login page
        router.navigate(['/login']);
      }
    })
  );
};