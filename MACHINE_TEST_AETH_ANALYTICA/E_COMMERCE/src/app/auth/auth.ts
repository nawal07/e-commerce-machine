import { HttpClient } from '@angular/common/http';
import { Injectable,signal } from '@angular/core';
import { Router } from '@angular/router';

@Injectable({
  providedIn: 'root',
})
export class Auth {
  
  api = 'https://dummyjson.com/auth/login';

  isLoggedIn = signal<boolean>(false);

  user = signal<any>(null);

  constructor(private http: HttpClient, private router: Router) {
    const saved = localStorage.getItem('user');
    if (saved) {
      this.user.set(JSON.parse(saved));
      this.isLoggedIn.set(true);
    }
  }
  
  login(username: string, password: string) {
    return this.http.post<any>(this.api, {
      username,
      password
    });
  }

  getUser() {
  const token = localStorage.getItem('token');
  if (!token) return null;

  return this.http.get<any>('https://dummyjson.com/auth/me', {
    headers: { Authorization: `Bearer ${token}` }
  });
}


  storeUserData(data: any) {
    localStorage.setItem('token', data.token);
    localStorage.setItem('user', JSON.stringify(data));
    this.isLoggedIn.set(true);
    this.user.set(data);  
  }

  logout() {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    this.isLoggedIn.set(false);
    this.router.navigate(['/login']);
  }

}
