
import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule, RouterLink],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class Login {

  private authService = inject(AuthService);
  private router = inject(Router);

  email: string = '';
  password: string = '';

  login() {

    const data = {
      email: this.email,
      password: this.password
    };

    this.authService.login(data).subscribe({

      next: (response) => {
        console.log('Login successful:', response);
        alert('Login successful');
        this.router.navigate(['/employees']);
      },

      error: (error) => {
        console.error('Login error:', error);
        alert('Invalid email or password');
      }

    });
  }
}
