import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable } from 'rxjs';
import { tap } from 'rxjs/operators';
import { environment } from 'src/environments/environment';

export type UserRole = 'Admin' | 'General User';

export interface LoginPayload {
  userId: string;
  password: string;
  role?: UserRole;
}

export interface AuthUser {
  id: string;
  userId: string;
  role: UserRole;
}

interface LoginResponse {
  token: string;
  user: AuthUser;
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private readonly storageKey = 'dashboard-auth';
  private currentUserSubject = new BehaviorSubject<AuthUser | null>(this.readUserFromStorage());
  currentUser$ = this.currentUserSubject.asObservable();

  constructor(private http: HttpClient) { }

  login(payload: LoginPayload, delayMs: number): Observable<LoginResponse> {
    return this.http
      .post<LoginResponse>(`${environment.apiBaseUrl}/auth/login?delayMs=${delayMs}`, payload)
      .pipe(
        tap((response) => {
          localStorage.setItem(this.storageKey, JSON.stringify(response));
          this.currentUserSubject.next(response.user);
        })
      );
  }

  logout(): void {
    localStorage.removeItem(this.storageKey);
    this.currentUserSubject.next(null);
  }

  getToken(): string {
    const raw = localStorage.getItem(this.storageKey);
    if (!raw) {
      return '';
    }
    const parsed = JSON.parse(raw) as LoginResponse;
    return parsed.token;
  }

  getCurrentUser(): AuthUser | null {
    return this.currentUserSubject.value;
  }

  isLoggedIn(): boolean {
    return !!this.getToken();
  }

  private readUserFromStorage(): AuthUser | null {
    const raw = localStorage.getItem(this.storageKey);
    if (!raw) {
      return null;
    }
    try {
      const parsed = JSON.parse(raw) as LoginResponse;
      return parsed.user;
    } catch {
      return null;
    }
  }
}
