import { Component } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { Auth } from '../auth';
import { Router } from '@angular/router';
import { ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})

export class Login {

  loginForm: any;
  loading = false;
  errorMsg = '';

  constructor(
    private fb: FormBuilder,
    private auth: Auth,
    private router: Router
  ) {
    this.loginForm = this.fb.group({
    username: ['', Validators.required],
    password: ['', Validators.required]
  });
  }


  submit() {
    if (this.loginForm.invalid) return;

    this.loading = true;
    this.errorMsg = '';

    const { username, password } = this.loginForm.value;

    this.auth.login(username!, password!).subscribe({
      next: (res) => {
        this.auth.storeUserData(res);
        this.loading = false;
        this.router.navigate(['/products']);
      },
      error: (err) => {
        this.errorMsg = 'Invalid username or password';
        this.loading = false;
      }
    });
  }

}


