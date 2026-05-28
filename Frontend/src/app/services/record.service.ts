import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from 'src/environments/environment';
import { AuthService, AuthUser } from './auth.service';

export interface AccessRecord {
  id: number;
  module: string;
  action: string;
  accessLevel: string;
  owner: string;
}

export interface RecordResponse {
  user: AuthUser;
  records: AccessRecord[];
}

@Injectable({
  providedIn: 'root'
})
export class RecordService {
  constructor(private http: HttpClient, private authService: AuthService) { }

  getRecords(delayMs: number): Observable<RecordResponse> {
    return this.http.get<RecordResponse>(
      `${environment.apiBaseUrl}/records?delayMs=${delayMs}`,
      { headers: this.authHeaders() }
    );
  }

  private authHeaders(): HttpHeaders {
    return new HttpHeaders({
      authorization: this.authService.getToken()
    });
  }
}
