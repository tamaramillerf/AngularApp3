import { Component } from '@angular/core';
import { Auth } from '../../services/auth';
import { Router, RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule, CommonModule, RouterModule],
  templateUrl: './login.html'
})
export class LoginComponent { 
  credentials = {
    username: '',
    password: ''
  };

  constructor(private auth: Auth, private router: Router) {}

  onLogin() {
    this.auth.login(this.credentials).subscribe({
      next: (res: any) => {
        if (res.success) {
          this.auth.setAuth(true);
          localStorage.setItem('auth', 'true');
          this.router.navigate(['/list']);
        }
      },
      error: (err: any) => {
        alert('Login failed!');
      }
    });
  }
}