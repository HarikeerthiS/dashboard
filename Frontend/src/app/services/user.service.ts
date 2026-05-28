import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from 'src/environments/environment';
import { AuthService, UserRole } from './auth.service';

export interface AppUser {
  _id: string;
  userId: string;
  role: UserRole;
}

export interface CreateUserPayload {
  userId: string;
  password: string;
  role: UserRole;
}

@Injectable({
  providedIn: 'root'
})
export class UserService {
  constructor(private http: HttpClient, private authService: AuthService) { }

  getUsers(delayMs: number): Observable<AppUser[]> {
    return this.http.get<AppUser[]>(
      `${environment.apiBaseUrl}/users?delayMs=${delayMs}`,
      { headers: this.authHeaders() }
    );
  }

  addUser(payload: CreateUserPayload): Observable<AppUser> {
    return this.http.post<AppUser>(
      `${environment.apiBaseUrl}/users`,
      payload,
      { headers: this.authHeaders() }
    );
  }

  deleteUser(id: string): Observable<{ message: string }> {
    return this.http.delete<{ message: string }>(
      `${environment.apiBaseUrl}/users/${id}`,
      { headers: this.authHeaders() }
    );
  }

  private authHeaders(): HttpHeaders {
    return new HttpHeaders({
      authorization: this.authService.getToken()
    });
  }
}
