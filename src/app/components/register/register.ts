import { CommonModule, NgClass } from '@angular/common';
import { Component } from '@angular/core';
import {
  AbstractControl,
  FormBuilder,
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  ValidationErrors,
  Validators,
} from '@angular/forms';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-register',
  imports: [RouterLink, NgClass, ReactiveFormsModule, CommonModule],
  templateUrl: './register.html',
  styleUrl: './register.css',
})
export class Register {
  registerForm: any;

  constructor(private router: Router) {
    this.registerForm = new FormGroup(
      {
        fullName: new FormControl('', [Validators.required, Validators.minLength(5)]),
        email: new FormControl('', [
          Validators.required,
          Validators.email,
          Validators.pattern(/^[\w-\.]+@([\w-]+\.)+[\w-]{2,4}$/),
        ]),
        mobile: new FormControl('', [
          Validators.required,
          Validators.pattern(/^(010|011|012|015)[0-9]{8}$/),
        ]),
        password: new FormControl('', [Validators.required, Validators.minLength(6)]),
        confirmPassword: new FormControl('', Validators.required),
      },
      {
        validators: this.confirmPasswordValidator,
      }
    );
  }

  confirmPasswordValidator(control: AbstractControl): ValidationErrors | null {
    const password = control.get('password')?.value;
    const confirmPassword = control.get('confirmPassword')?.value;
    return password === confirmPassword ? null : { passwordMismatch: true };
  }

  onSubmit() {
    if (this.registerForm.valid) {
      console.log(this.registerForm.value);
      alert(JSON.stringify(this.registerForm.value));
      this.registerForm.reset();

      setTimeout(() => {
        this.router.navigate(['/login']);
      }, 1000);
    }
  }

  onReset() {
    this.registerForm.reset();
  }
}
