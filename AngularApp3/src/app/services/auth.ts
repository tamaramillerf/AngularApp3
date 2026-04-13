import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class Auth {
  baseUrl = 'http://localhost/AngularApp3/'; 
  isAuthenticated: boolean = false;

  constructor(private http: HttpClient, private router: Router) {}

  register(user: any): Observable<any> {
    return this.http.post<any>(`${this.baseUrl}register.php`, user);
  }

  login(credentials: any): Observable<any> {
    return this.http.post<any>(`${this.baseUrl}login.php`, credentials);
  }

  logout() {
    localStorage.removeItem('auth');
    this.isAuthenticated = false;
    this.router.navigate(['/login']);
  }

  setAuth(auth: boolean) {
    this.isAuthenticated = auth;
  }
}