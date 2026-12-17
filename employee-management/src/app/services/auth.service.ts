
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap } from 'rxjs';

export interface AuthResponse {
  token: string;
  name: string;
  email: string;
  role: string;
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private http = inject(HttpClient);

  private apiUrl = 'http://localhost:9090/api/auth';

  register(data: any): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(
      `${this.apiUrl}/register`, data
    ).pipe(
      tap(response => this.saveToken(response))
    );
  }

  login(data: any): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(
      `${this.apiUrl}/login`, data
    ).pipe(
      tap(response => this.saveToken(response))
    );
  }

  private saveToken(response: AuthResponse) {
    sessionStorage.setItem('token', response.token);
    sessionStorage.setItem('userName', response.name);
    sessionStorage.setItem('role', response.role);
  }

  getToken(): string | null {
    return sessionStorage.getItem('token');
  }

  isLoggedIn(): boolean {
    return !!this.getToken();
  }

  logout() {
    sessionStorage.clear();
  }
}
