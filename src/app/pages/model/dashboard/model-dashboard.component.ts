import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ApiService } from '../../../services/api.service';
import { AuthService } from '../../../services/auth.service';
import { SidebarComponent } from '../../../components/sidebar/sidebar.component';

@Component({
    selector: 'app-model-dashboard',
    standalone: true,
    imports: [CommonModule, RouterLink, SidebarComponent],
    template: `
    <div class="dashboard-layout">
      <app-sidebar [navItems]="navItems" />
      <main class="main-content">
        <div class="page-header fade-in-up">
          <div>
            <h1>Welcome back, <span class="gradient-text">{{ userName }}</span> 👋</h1>
            <p class="header-sub">Here's what's happening with your profile</p>
          </div>
          <a routerLink="/model/profile" class="btn-primary">Edit Profile</a>
        </div>

        <!-- Stats -->
        <div class="stats-grid fade-in-up">
          <div class="stat-card" *ngFor="let stat of stats">
            <div class="stat-icon">{{ stat.icon }}</div>
            <div class="stat-info">
              <div class="stat-val">{{ stat.value }}</div>
              <div class="stat-label">{{ stat.label }}</div>
            </div>
          </div>
        </div>

        <!-- Activity -->
        <div class="section-grid">
          <div class="mc-card activity-card">
            <h3>Recent Agent Activity</h3>
            <div *ngIf="notifications.length === 0" class="empty-state">No activity yet</div>
            <div class="notif-list">
              <div class="notif-item" *ngFor="let n of notifications">
                <div class="notif-avatar">{{ n.from?.name?.[0] || 'A' }}</div>
                <div class="notif-body">
                  <div class="notif-msg">{{ n.message }}</div>
                  <div class="notif-time">{{ n.createdAt | date:'short' }}</div>
                </div>
                <span class="badge badge-purple">{{ n.type | titlecase }}</span>
              </div>
            </div>
          </div>

          <div class="mc-card quick-links-card">
            <h3>Quick Actions</h3>
            <div class="quick-links">
              <a routerLink="/model/profile" class="quick-link">
                <span class="ql-icon">✏️</span>
                <div><div class="ql-title">Update Profile</div><div class="ql-sub">Keep your info current</div></div>
              </a>
              <a routerLink="/model/portfolio" class="quick-link">
                <span class="ql-icon">📸</span>
                <div><div class="ql-title">Upload Photos</div><div class="ql-sub">Add portfolio images</div></div>
              </a>
              <a routerLink="/model/agents" class="quick-link">
                <span class="ql-icon">🏢</span>
                <div><div class="ql-title">Interested Agents</div><div class="ql-sub">View who shortlisted you</div></div>
              </a>
              <a routerLink="/model/messages" class="quick-link">
                <span class="ql-icon">💬</span>
                <div><div class="ql-title">Messages</div><div class="ql-sub">Chat with agents</div></div>
              </a>
            </div>
          </div>
        </div>
      </main>
    </div>
  `,
    styles: [`
    .main-content { flex: 1; padding: 2rem; overflow-y: auto; }
    .page-header { display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 2rem; }
    .page-header h1 { font-size: 1.6rem; font-weight: 800; }
    .header-sub { color: var(--text-secondary); margin-top: 0.25rem; }
    .stats-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(160px, 1fr)); gap: 1rem; margin-bottom: 2rem; }
    .stat-card { background: var(--bg-card); border: 1px solid var(--border); border-radius: 16px; padding: 1.25rem; display: flex; align-items: center; gap: 1rem; transition: all 0.3s; }
    .stat-card:hover { border-color: var(--border-strong); transform: translateY(-2px); }
    .stat-icon { font-size: 2rem; }
    .stat-val { font-size: 1.5rem; font-weight: 800; }
    .stat-label { font-size: 0.8rem; color: var(--text-secondary); }
    .section-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 1.5rem; }
    .activity-card, .quick-links-card { padding: 1.5rem; }
    .activity-card h3, .quick-links-card h3 { font-size: 1rem; font-weight: 700; margin-bottom: 1.25rem; }
    .empty-state { color: var(--text-secondary); text-align: center; padding: 2rem; font-size: 0.9rem; }
    .notif-list { display: flex; flex-direction: column; gap: 0.75rem; }
    .notif-item { display: flex; align-items: center; gap: 0.75rem; padding: 0.75rem; background: var(--bg-secondary); border-radius: 10px; }
    .notif-avatar { width: 36px; height: 36px; border-radius: 50%; background: linear-gradient(135deg, var(--accent-dark), var(--accent)); display: grid; place-items: center; font-weight: 700; font-size: 0.9rem; flex-shrink: 0; }
    .notif-msg { font-size: 0.85rem; font-weight: 500; }
    .notif-time { font-size: 0.75rem; color: var(--text-secondary); }
    .notif-body { flex: 1; }
    .quick-links { display: flex; flex-direction: column; gap: 0.6rem; }
    .quick-link { display: flex; align-items: center; gap: 1rem; padding: 0.9rem; background: var(--bg-secondary); border-radius: 10px; text-decoration: none; color: inherit; transition: all 0.2s; }
    .quick-link:hover { background: rgba(168,85,247,0.1); }
    .ql-icon { font-size: 1.3rem; }
    .ql-title { font-weight: 600; font-size: 0.9rem; }
    .ql-sub { font-size: 0.75rem; color: var(--text-secondary); }
    @media (max-width: 1024px) { .section-grid { grid-template-columns: 1fr; } }
  `]
})
export class ModelDashboardComponent implements OnInit {
    userName = '';
    notifications: any[] = [];
    stats = [
        { icon: '👁️', value: '0', label: 'Profile Views' },
        { icon: '⭐', value: '0', label: 'Shortlisted' },
        { icon: '💬', value: '0', label: 'Messages' },
        { icon: '📸', value: '0', label: 'Portfolio' },
    ];

    navItems = [
        { label: 'Dashboard', route: '/model/dashboard', icon: '🏠' },
        { label: 'My Profile', route: '/model/profile', icon: '👤' },
        { label: 'Portfolio', route: '/model/portfolio', icon: '📸' },
        { label: 'Agents Interested', route: '/model/agents', icon: '🏢' },
        { label: 'Messages', route: '/model/messages', icon: '💬' },
        { label: 'Notifications', route: '/model/notifications', icon: '🔔' },
    ];

    constructor(private auth: AuthService, private api: ApiService) { }

    ngOnInit() {
        this.userName = this.auth.currentUser?.name ?? 'Model';
        this.api.getNotifications().subscribe((data: any) => {
            this.notifications = data.slice(0, 5);
            this.stats[0].value = data.filter((n: any) => n.type === 'profile_view').length.toString();
            this.stats[1].value = data.filter((n: any) => n.type === 'shortlisted').length.toString();
            this.stats[2].value = data.filter((n: any) => n.type === 'message_request').length.toString();
        });
    }
}
