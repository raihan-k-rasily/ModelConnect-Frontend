import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ApiService } from '../../../services/api.service';
import { AuthService } from '../../../services/auth.service';
import { SidebarComponent } from '../../../components/sidebar/sidebar.component';

@Component({
    selector: 'app-agent-dashboard',
    standalone: true,
    imports: [CommonModule, RouterLink, SidebarComponent],
    template: `
    <div class="dashboard-layout">
      <app-sidebar [navItems]="navItems" />
      <main class="main-content">
        <div class="page-header fade-in-up">
          <div>
            <h1>Welcome back, <span class="gradient-text">{{ userName }}</span> 🏢</h1>
            <p class="header-sub">Discover and connect with top models</p>
          </div>
          <a routerLink="/agent/search" class="btn-primary">🔍 Search Models</a>
        </div>

        <div class="stats-grid fade-in-up">
          <div class="stat-card" *ngFor="let stat of stats">
            <div class="stat-icon">{{ stat.icon }}</div>
            <div><div class="stat-val">{{ stat.value }}</div><div class="stat-label">{{ stat.label }}</div></div>
          </div>
        </div>

        <div class="section-grid">
          <div class="mc-card shortlist-preview">
            <div class="card-header"><h3>Shortlisted Models</h3><a routerLink="/agent/shortlist" class="view-all">View all →</a></div>
            <div *ngIf="shortlisted.length === 0" class="empty-state-sm">No models shortlisted yet</div>
            <div class="shortlist-items">
              <div class="shortlist-item" *ngFor="let fav of shortlisted.slice(0,4)">
                <div class="model-avatar">{{ fav.model?.name?.[0] }}</div>
                <div>
                  <div class="item-name">{{ fav.model?.name }}</div>
                  <div class="item-sub">{{ fav.model?.email }}</div>
                </div>
              </div>
            </div>
          </div>

          <div class="mc-card quick-links-card">
            <h3>Quick Actions</h3>
            <div class="quick-links">
              <a routerLink="/agent/search" class="quick-link">
                <span class="ql-icon">🔍</span>
                <div><div class="ql-title">Search Models</div><div class="ql-sub">Filter by location, height, category</div></div>
              </a>
              <a routerLink="/agent/shortlist" class="quick-link">
                <span class="ql-icon">⭐</span>
                <div><div class="ql-title">My Shortlist</div><div class="ql-sub">View saved models</div></div>
              </a>
              <a routerLink="/agent/messages" class="quick-link">
                <span class="ql-icon">💬</span>
                <div><div class="ql-title">Messages</div><div class="ql-sub">Chat with models</div></div>
              </a>
              <a routerLink="/agent/profile" class="quick-link">
                <span class="ql-icon">🏢</span>
                <div><div class="ql-title">Agency Profile</div><div class="ql-sub">Update agency details</div></div>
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
    .stat-card { background: var(--bg-card); border: 1px solid var(--border); border-radius: 16px; padding: 1.25rem; display: flex; align-items: center; gap: 1rem; }
    .stat-icon { font-size: 2rem; }
    .stat-val { font-size: 1.5rem; font-weight: 800; }
    .stat-label { font-size: 0.8rem; color: var(--text-secondary); }
    .section-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 1.5rem; }
    .shortlist-preview, .quick-links-card { padding: 1.5rem; }
    .card-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 1.25rem; }
    .card-header h3 { font-size: 1rem; font-weight: 700; }
    .view-all { color: var(--accent-light); font-size: 0.85rem; text-decoration: none; }
    .quick-links-card h3 { font-size: 1rem; font-weight: 700; margin-bottom: 1.25rem; }
    .empty-state-sm { color: var(--text-secondary); text-align: center; padding: 2rem; font-size: 0.9rem; }
    .shortlist-items { display: flex; flex-direction: column; gap: 0.6rem; }
    .shortlist-item { display: flex; align-items: center; gap: 0.75rem; padding: 0.75rem; background: var(--bg-secondary); border-radius: 10px; }
    .model-avatar { width: 36px; height: 36px; border-radius: 50%; background: linear-gradient(135deg, var(--accent-dark), var(--accent)); display: grid; place-items: center; font-weight: 700; font-size: 0.9rem; flex-shrink: 0; }
    .item-name { font-weight: 600; font-size: 0.9rem; }
    .item-sub { font-size: 0.75rem; color: var(--text-secondary); }
    .quick-links { display: flex; flex-direction: column; gap: 0.6rem; }
    .quick-link { display: flex; align-items: center; gap: 1rem; padding: 0.9rem; background: var(--bg-secondary); border-radius: 10px; text-decoration: none; color: inherit; transition: all 0.2s; }
    .quick-link:hover { background: rgba(168,85,247,0.1); }
    .ql-icon { font-size: 1.3rem; }
    .ql-title { font-weight: 600; font-size: 0.9rem; }
    .ql-sub { font-size: 0.75rem; color: var(--text-secondary); }
    @media (max-width: 1024px) { .section-grid { grid-template-columns: 1fr; } }
  `]
})
export class AgentDashboardComponent implements OnInit {
    userName = '';
    shortlisted: any[] = [];
    stats = [
        { icon: '🔍', value: '0', label: 'Models Viewed' },
        { icon: '⭐', value: '0', label: 'Shortlisted' },
        { icon: '💬', value: '0', label: 'Conversations' },
    ];

    navItems = [
        { label: 'Dashboard', route: '/agent/dashboard', icon: '🏠' },
        { label: 'Search Models', route: '/agent/search', icon: '🔍' },
        { label: 'Shortlist', route: '/agent/shortlist', icon: '⭐' },
        { label: 'Agency Profile', route: '/agent/profile', icon: '🏢' },
        { label: 'Messages', route: '/agent/messages', icon: '💬' },
        { label: 'Notifications', route: '/agent/notifications', icon: '🔔' },
    ];

    constructor(private auth: AuthService, private api: ApiService) { }

    ngOnInit() {
        this.userName = this.auth.currentUser?.name ?? 'Agent';
        this.api.getMyFavorites().subscribe((data: any) => {
            this.shortlisted = data;
            this.stats[1].value = data.length.toString();
        });
    }
}
