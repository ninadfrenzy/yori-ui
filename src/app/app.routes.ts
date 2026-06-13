import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth.guard';

export const routes: Routes = [
    // 1. Default Route Redirect
  { 
    path: '', 
    redirectTo: 'login', 
    pathMatch: 'full' 
  },

  // 2. Login Page Route
  { 
    path: 'login', 
    loadComponent: () => import('./features/auth/pages/login/login').then(m => m.Login)
  },
  // 3. Overview Page Route
  { 
    path: 'overview', 
    loadComponent: () => import('./features/dashboard/pages/overview/overview').then(m => m.Overview),
    canActivate: [authGuard]
  },
  // 4. Signup Page Route
  { 
    path: 'signup', 
    loadComponent: () => import('./features/auth/pages/signup/signup').then(m => m.Signup)
  },

  // 5. Fallback Route (Wildcard for 404s)
  { 
    path: '**', 
    redirectTo: 'login' 
  }
];
