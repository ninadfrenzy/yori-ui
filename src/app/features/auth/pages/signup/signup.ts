import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { AuthService } from '../../../../core/auth/auth.service';

@Component({
  selector: 'app-signup',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './signup.html'
})
export class Signup {
  private fb = inject(FormBuilder);
  private authService = inject(AuthService);
  private router = inject(Router);

  signupForm: FormGroup;
  errorMessage: string | null = null;
  isLoading = false;

  constructor() {
    // Initializing form architecture with validators matching UI hints
    this.signupForm = this.fb.group({
      fullName: ['', [Validators.required]],
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(8)]],
      terms: [false, [Validators.requiredTrue]] // Forces checkbox to be true
    });
  }

  onSubmit(): void {
    if (this.signupForm.invalid) {
      this.signupForm.markAllAsTouched();
      return;
    }

    this.isLoading = true;
    this.errorMessage = null;

    const { email, password, fullName } = this.signupForm.value;

    this.authService.signUp(email, password, fullName).subscribe({
      next: () => {
        this.isLoading = false;
        // Registration successful! Redirect directly to the dashboard spread
        this.router.navigate(['/dashboard']);
      },
      error: (err) => {
        this.isLoading = false;
        // Catching raw Firebase errors and assigning readable fallbacks
        if (err.code === 'auth/email-already-in-use') {
          this.errorMessage = 'This email is already associated with an account.';
        } else {
          this.errorMessage = 'An error occurred during signup. Please try again.';
        }
      }
    });
  }
}