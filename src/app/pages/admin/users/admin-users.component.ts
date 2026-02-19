import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ApiService } from '../../../services/api.service';
import { SidebarComponent } from '../../../components/sidebar/sidebar.component';

@Component({
    selector: 'app-admin-users',
    standalone: true,
    imports: [CommonModule, SidebarComponent],
    template: `
    <div class="dashboard-layout">
      <app-sidebar [navItems]="navItems" />
      <main class="main-content">
        <div class="page-header fade-in-up">
          <div><h1>Manage Users</h1><p class="header-sub">All registered users on the platform</p></div>
          <div class="role-filter">
            <button [class.active]="filter === ''" (click)="setFilter('')">All</button>
            <button [class.active]="filter === 'model'" (click)="setFilter('model')">Models</button>
            <button [class.active]="filter === 'agent'" (click)="setFilter('agent')">Agents</button>
          </div>
        </div>
        <div class="users-table mc-card fade-in-up">
          <table>
            <thead>
              <tr><th>User</th><th>Email</th><th>Role</th><th>Joined</th><th>Actions</th></tr>
            </thead>
            <tbody>
              <tr *ngFor="let u of users">
                <td><div class="user-cell"><div class="u-avatar">{{ u.name?.[0] }}</div>{{ u.name }}</div></td>
                <td>{{ u.email }}</td>
                <td><span class="badge" [class.badge-purple]="u.role==='model'" [class.badge-amber]="u.role==='agent'" [class.badge-red]="u.role==='admin'">{{ u.role }}</span></td>
                <td>{{ u.createdAt | date:'mediumDate' }}</td>
                <td><button class="btn-reject-sm" (click)="deleteUser(u)" *ngIf="u.role !== 'admin'">Delete</button></td>
              </tr>
            </tbody>
          </table>
        </div>
      </main>
    </div>
  `,
    styles: [`
    .main-content { flex: 1; padding: 2rem; overflow-y: auto; }
    .page-header { display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 2rem; }
    .page-header h1 { font-size: 1.6rem; font-weight: 800; }
    .header-sub { color: var(--text-secondary); margin-top: 0.25rem; }
    .role-filter { display: flex; gap: 0.5rem; }
    .role-filter button { padding: 0.5rem 1rem; border-radius: 8px; border: 1.5px solid var(--border); background: transparent; color: var(--text-secondary); cursor: pointer; font-size: 0.85rem; transition: all 0.2s; }
    .role-filter button.active { border-color: var(--accent); color: var(--accent-light); background: rgba(168,85,247,0.1); }
    .users-table { padding: 0; overflow: hidden; }
    table { width: 100%; border-collapse: collapse; }
    thead { background: var(--bg-secondary); }
    th { padding: 1rem; text-align: left; font-size: 0.8rem; color: var(--text-secondary); font-weight: 600; text-transform: uppercase; letter-spacing: 0.05em; }
    td { padding: 0.9rem 1rem; border-bottom: 1px solid rgba(255,255,255,0.05); font-size: 0.88rem; }
    tr:last-child td { border-bottom: none; }
    tr:hover td { background: var(--bg-secondary); }
    .user-cell { display: flex; align-items: center; gap: 0.75rem; }
    .u-avatar { width: 32px; height: 32px; border-radius: 50%; background: linear-gradient(135deg, var(--accent-dark), var(--accent)); display: grid; place-items: center; font-weight: 700; font-size: 0.85rem; flex-shrink: 0; }
    .btn-reject-sm { padding: 0.3rem 0.75rem; background: rgba(239,68,68,0.1); color: #f87171; border: 1px solid rgba(239,68,68,0.3); border-radius: 6px; cursor: pointer; font-size: 0.8rem; transition: all 0.2s; }
    .btn-reject-sm:hover { background: rgba(239,68,68,0.2); }
  `]
})
export class AdminUsersComponent implements OnInit {
    users: any[] = [];
    filter = '';

    navItems = [
        { label: 'Dashboard', route: '/admin/dashboard', icon: '🏠' },
        { label: 'Manage Users', route: '/admin/users', icon: '👥' },
        { label: 'Approvals', route: '/admin/approvals', icon: '✅' },
    ];

    constructor(private api: ApiService) { }

    ngOnInit() { this.loadUsers(); }

    setFilter(role: string) { this.filter = role; this.loadUsers(); }

    loadUsers() {
        const params = this.filter ? { role: this.filter } : {};
        this.api.getAllUsers(params).subscribe((d: any) => this.users = d.users);
    }

    deleteUser(u: any) {
        if (confirm(`Delete user ${u.name}?`)) {
            this.api.deleteUser(u._id).subscribe(() => { this.users = this.users.filter(user => user._id !== u._id); });
        }
    }
}
