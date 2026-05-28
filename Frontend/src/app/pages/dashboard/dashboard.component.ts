import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService, AuthUser, UserRole } from 'src/app/services/auth.service';
import { AccessRecord, RecordService } from 'src/app/services/record.service';
import { AppUser, UserService } from 'src/app/services/user.service';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent implements OnInit {
  user: AuthUser | null = null;
  records: AccessRecord[] = [];
  users: AppUser[] = [];
  loadingRecords = false;
  loadingUsers = false;
  delayMs = 1500;
  infoMessage = '';
  error = '';

  newUserId = '';
  newPassword = '';
  newRole: UserRole = 'General User';

  constructor(
    private authService: AuthService,
    private recordService: RecordService,
    private userService: UserService,
    private router: Router
  ) { }

  ngOnInit(): void {
    this.user = this.authService.getCurrentUser();
    this.loadAll();
  }

  get isAdmin(): boolean {
    return this.user?.role === 'Admin';
  }

  loadAll(): void {
    this.error = '';
    this.infoMessage = 'Loading dashboard modules asynchronously...';
    this.loadRecords();
    if (this.isAdmin) {
      this.loadUsers();
    }
  }

  loadRecords(): void {
    this.loadingRecords = true;
    this.recordService.getRecords(this.delayMs).subscribe({
      next: (response) => {
        this.records = response.records;
        this.loadingRecords = false;
        this.infoMessage = 'Records loaded successfully.';
      },
      error: (err) => {
        this.loadingRecords = false;
        this.error = err?.error?.message || 'Unable to load records';
      }
    });
  }

  loadUsers(): void {
    this.loadingUsers = true;
    this.userService.getUsers(this.delayMs).subscribe({
      next: (response) => {
        this.users = response;
        this.loadingUsers = false;
      },
      error: (err) => {
        this.loadingUsers = false;
        this.error = err?.error?.message || 'Unable to load users';
      }
    });
  }

  addUser(): void {
    this.error = '';
    this.userService.addUser({
      userId: this.newUserId,
      password: this.newPassword,
      role: this.newRole
    }).subscribe({
      next: () => {
        this.newUserId = '';
        this.newPassword = '';
        this.newRole = 'General User';
        this.loadUsers();
      },
      error: (err) => {
        this.error = err?.error?.message || 'Unable to add user';
      }
    });
  }

  deleteUser(id: string): void {
    this.error = '';
    this.userService.deleteUser(id).subscribe({
      next: () => this.loadUsers(),
      error: (err) => {
        this.error = err?.error?.message || 'Unable to delete user';
      }
    });
  }

  logout(): void {
    this.authService.logout();
    this.router.navigate(['/login']);
  }
}
