import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { AuthService } from '../../../../core/auth/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './login.html'
})
export class Login {
  private fb = inject(FormBuilder);
  private authService = inject(AuthService);
  private router = inject(Router);

  loginForm: FormGroup;
  errorMessage: string | null = null;
  isLoading = false;

  constructor() {
    this.loginForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(8)]],
      rememberMe: [false]
    });
  }

  onSubmit(): void {
    if (this.loginForm.invalid) {
      this.loginForm.markAllAsTouched();
      return;
    }

    this.isLoading = true;
    this.errorMessage = null;

    const { email, password } = this.loginForm.value;

    this.authService.logIn(email, password).subscribe({
      next: () => {
        this.isLoading = false;
        // Access granted! Transition directly to the main workspace daily spread
        this.router.navigate(['/overview']);
      },
      error: (err) => {
        this.isLoading = false;
        // Parse typical Firebase auth runtime errors
        if (err.code === 'auth/invalid-credential' || err.code === 'auth/user-not-found' || err.code === 'auth/wrong-password') {
          this.errorMessage = 'Invalid email address or password confirmation.';
        } else if (err.code === 'auth/too-many-requests') {
          this.errorMessage = 'Access temporarily locked due to multiple failed login attempts. Try again later.';
        } else {
          this.errorMessage = 'An authentication error occurred. Please try again.';
        }
      }
    });
  }
}