import { Component, Input } from '@angular/core';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { CommonModule } from '@angular/common';

interface NavItem { label: string; route: string; icon: string; }

@Component({
    selector: 'app-sidebar',
    standalone: true,
    imports: [CommonModule, RouterLink, RouterLinkActive],
    template: `
    <aside class="sidebar">
      <!-- Logo -->
      <div class="sidebar-logo">
        <div class="logo-icon">M</div>
        <span class="logo-text">ModelConnect</span>
      </div>

      <!-- User info -->
      <div class="user-pill">
        <div class="avatar">{{ userInitial }}</div>
        <div class="user-info">
          <div class="user-name">{{ userName }}</div>
          <div class="user-role">{{ userRole | titlecase }}</div>
        </div>
      </div>

      <!-- Nav -->
      <nav class="sidebar-nav">
        <a *ngFor="let item of navItems"
           [routerLink]="item.route"
           routerLinkActive="active"
           class="nav-item">
          <span class="nav-icon" [innerHTML]="item.icon"></span>
          <span>{{ item.label }}</span>
        </a>
      </nav>

      <!-- Logout -->
      <button class="logout-btn" (click)="logout()">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/>
          <polyline points="16 17 21 12 16 7"/>
          <line x1="21" y1="12" x2="9" y2="12"/>
        </svg>
        Logout
      </button>
    </aside>
  `,
    styles: [`
    .sidebar {
      width: 260px;
      background: var(--bg-secondary);
      border-right: 1px solid var(--border);
      display: flex;
      flex-direction: column;
      padding: 1.5rem 1rem;
      height: 100vh;
      position: sticky;
      top: 0;
    }
    .sidebar-logo {
      display: flex; align-items: center; gap: 0.75rem;
      padding: 0.5rem; margin-bottom: 1.5rem;
    }
    .logo-icon {
      width: 36px; height: 36px; border-radius: 10px;
      background: linear-gradient(135deg, var(--accent-dark), var(--accent));
      display: grid; place-items: center;
      font-weight: 800; font-size: 1.1rem; color: white;
    }
    .logo-text { font-weight: 700; font-size: 1rem; letter-spacing: -0.01em; }
    .user-pill {
      display: flex; align-items: center; gap: 0.75rem;
      background: var(--bg-card); border: 1px solid var(--border);
      border-radius: 12px; padding: 0.75rem; margin-bottom: 1.5rem;
    }
    .avatar {
      width: 38px; height: 38px; border-radius: 50%;
      background: linear-gradient(135deg, var(--accent-dark), var(--accent));
      display: grid; place-items: center;
      font-weight: 700; color: white; font-size: 1rem; flex-shrink: 0;
    }
    .user-name { font-weight: 600; font-size: 0.9rem; }
    .user-role { font-size: 0.75rem; color: var(--accent-light); }
    .sidebar-nav { flex: 1; display: flex; flex-direction: column; gap: 0.25rem; }
    .nav-item {
      display: flex; align-items: center; gap: 0.75rem;
      padding: 0.7rem 0.9rem; border-radius: 10px;
      color: var(--text-secondary); text-decoration: none;
      font-size: 0.9rem; font-weight: 500;
      transition: all 0.2s ease;
    }
    .nav-item:hover { background: var(--bg-card); color: var(--text-primary); }
    .nav-item.active {
      background: rgba(168, 85, 247, 0.15);
      color: var(--accent-light);
      font-weight: 600;
    }
    .nav-icon { width: 18px; flex-shrink: 0; }
    .logout-btn {
      display: flex; align-items: center; gap: 0.5rem;
      padding: 0.7rem 0.9rem; border-radius: 10px;
      background: rgba(239, 68, 68, 0.1); color: #f87171;
      border: 1px solid rgba(239, 68, 68, 0.2);
      cursor: pointer; font-size: 0.9rem; font-weight: 500;
      transition: all 0.2s ease; width: 100%;
      margin-top: 0.5rem;
    }
    .logout-btn:hover { background: rgba(239, 68, 68, 0.2); }
  `]
})
export class SidebarComponent {
    @Input() navItems: NavItem[] = [];

    constructor(private auth: AuthService, private router: Router) { }

    get userInitial() { return this.auth.currentUser?.name?.[0]?.toUpperCase() ?? 'U'; }
    get userName() { return this.auth.currentUser?.name ?? 'User'; }
    get userRole() { return this.auth.currentUser?.role ?? ''; }

    logout() {
        this.auth.logout();
        this.router.navigate(['/login']);
    }
}
