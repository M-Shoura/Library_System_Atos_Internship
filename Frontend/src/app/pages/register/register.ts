import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators, AbstractControl, ValidationErrors } from '@angular/forms';
import { AuthService } from '../../services/auth'; // <-- This path should be correct

// Custom Validator
function passwordMatcher(control: AbstractControl): ValidationErrors | null {
  const password = control.get('password');
  const confirmPassword = control.get('confirmPassword');
  if (password && confirmPassword && password.value !== confirmPassword.value) {
    return { 'mismatch': true };
  }
  return null;
}

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, RouterModule, ReactiveFormsModule],
  templateUrl: './register.html',
  styleUrls: ['./register.css']
})
export class RegisterComponent implements OnInit {
  public registerForm!: FormGroup;
  public errorMessage: string | null = null;
  public successMessage: string | null = null;

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private router: Router
  ) { }

  ngOnInit(): void {
    // --- This form now matches your C# RegisterDTO ---
    this.registerForm = this.fb.group({
      displayName: ['', Validators.required], // <-- ADDED
      email: ['', [Validators.required, Validators.email]],
      phone: ['', Validators.required], // <-- ADDED
      password: ['', [Validators.required, Validators.minLength(6)]],
      confirmPassword: ['', Validators.required]
    }, { validators: passwordMatcher });
  }

  onSubmit(): void {
    this.errorMessage = null;
    this.successMessage = null;

    if (this.registerForm.invalid) {
      // Mark all fields as touched to show validation errors
      this.registerForm.markAllAsTouched();
      return;
    }

    // Create a copy and remove confirmPassword before sending
    const formData = { ...this.registerForm.value };
    delete formData.confirmPassword;

    this.authService.register(formData).subscribe(
      () => {
        this.successMessage = 'Registration successful! You will be redirected to login...';
        // On success, send them to the login page after 2 seconds
        setTimeout(() => {
          this.router.navigate(['/login']);
        }, 2000);
      },
      (error: any) => {
        // --- THIS IS THE FIX for [object Object] ---
        if (error.status === 400) {
            if (error.error.errors) {
                // This handles ASP.NET Core's default validation errors
                // It will find the "errors" object and join the messages.
                const validationErrors = error.error.errors;
                const messages = Object.keys(validationErrors)
                  .map(key => `${key}: ${validationErrors[key].join(' ')}`)
                  .join('; ');
                this.errorMessage = messages || "Validation failed.";
            } else if (Array.isArray(error.error)) {
                // This handles ASP.NET Identity's CreateAsync errors
                const messages = error.error.map((e: any) => e.description).join(' ');
                this.errorMessage = messages;
            } else if (typeof error.error === 'string') {
                // This handles your manual "Email already taken" check
                this.errorMessage = "Email is already taken.";
            } else {
                 this.errorMessage = "Registration failed. Check your inputs.";
            }
        } else if (error.status === 401) {
             // This handles the "Unauthorized" from your C# code
             this.errorMessage = "Registration failed. Check password requirements.";
        } else {
            this.errorMessage = 'An unknown error occurred. Please try again.';
        }
        console.error('Registration error:', error);
      }
    );
  }
}