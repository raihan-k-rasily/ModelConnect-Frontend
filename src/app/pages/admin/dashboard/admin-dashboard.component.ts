import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ApiService } from '../../../services/api.service';
import { SidebarComponent } from '../../../components/sidebar/sidebar.component';

@Component({
    selector: 'app-admin-dashboard',
    standalone: true,
    imports: [CommonModule, RouterLink, SidebarComponent],
    template: `
    <div class="dashboard-layout">
      <app-sidebar [navItems]="navItems" />
      <main class="main-content">
        <div class="page-header fade-in-up">
          <div><h1>Admin Dashboard</h1><p class="header-sub">Platform overview and management</p></div>
        </div>

        <!-- Stats -->
        <div class="stats-grid fade-in-up">
          <div class="stat-card mc-card" *ngFor="let s of statCards">
            <div class="stat-icon">{{ s.icon }}</div>
            <div>
              <div class="stat-num">{{ s.value }}</div>
              <div class="stat-label">{{ s.label }}</div>
            </div>
          </div>
        </div>

        <div class="section-grid">
          <div class="mc-card pending-card">
            <div class="card-header">
              <h3>⏳ Pending Approvals</h3>
              <a routerLink="/admin/approvals" class="view-all">Manage →</a>
            </div>
            <div *ngIf="pending.length === 0" class="empty-sm">All caught up! No pending approvals.</div>
            <div class="pending-list">
              <div class="pending-item" *ngFor="let p of pending.slice(0,5)">
                <div class="p-avatar">{{ p.user?.name?.[0] }}</div>
                <div class="p-info">
                  <div class="p-name">{{ p.user?.name }}</div>
                  <div class="p-email">{{ p.user?.email }}</div>
                </div>
                <span class="badge badge-amber">Pending</span>
              </div>
            </div>
          </div>

          <div class="mc-card quick-links-card">
            <h3>Quick Actions</h3>
            <div class="quick-links">
              <a routerLink="/admin/approvals" class="quick-link">
                <span class="ql-icon">✅</span>
                <div><div class="ql-title">Approve Profiles</div><div class="ql-sub">Review model registrations</div></div>
              </a>
              <a routerLink="/admin/users" class="quick-link">
                <span class="ql-icon">👥</span>
                <div><div class="ql-title">Manage Users</div><div class="ql-sub">View all models and agents</div></div>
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
    .stats-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(180px, 1fr)); gap: 1rem; margin-bottom: 2rem; }
    .stat-card { padding: 1.5rem; display: flex; align-items: center; gap: 1rem; }
    .stat-icon { font-size: 2.5rem; }
    .stat-num { font-size: 1.8rem; font-weight: 800; background: linear-gradient(135deg, var(--accent-light), var(--gold)); -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text; }
    .stat-label { font-size: 0.82rem; color: var(--text-secondary); }
    .section-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 1.5rem; }
    .pending-card, .quick-links-card { padding: 1.5rem; }
    .card-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 1.25rem; }
    .card-header h3 { font-size: 1rem; font-weight: 700; }
    .view-all { color: var(--accent-light); font-size: 0.85rem; text-decoration: none; }
    .quick-links-card h3 { font-size: 1rem; font-weight: 700; margin-bottom: 1.25rem; }
    .empty-sm { color: var(--text-secondary); text-align: center; padding: 2rem; font-size: 0.9rem; }
    .pending-list { display: flex; flex-direction: column; gap: 0.65rem; }
    .pending-item { display: flex; align-items: center; gap: 0.75rem; padding: 0.75rem; background: var(--bg-secondary); border-radius: 10px; }
    .p-avatar { width: 36px; height: 36px; border-radius: 50%; background: linear-gradient(135deg, var(--accent-dark), var(--accent)); display: grid; place-items: center; font-weight: 700; flex-shrink: 0; }
    .p-info { flex: 1; }
    .p-name { font-weight: 600; font-size: 0.9rem; }
    .p-email { font-size: 0.78rem; color: var(--text-secondary); }
    .quick-links { display: flex; flex-direction: column; gap: 0.75rem; }
    .quick-link { display: flex; align-items: center; gap: 1rem; padding: 1rem; background: var(--bg-secondary); border-radius: 10px; text-decoration: none; color: inherit; transition: all 0.2s; }
    .quick-link:hover { background: rgba(168,85,247,0.1); }
    .ql-icon { font-size: 1.5rem; }
    .ql-title { font-weight: 600; }
    .ql-sub { font-size: 0.8rem; color: var(--text-secondary); }
    @media (max-width: 1024px) { .section-grid { grid-template-columns: 1fr; } }
  `]
})
export class AdminDashboardComponent implements OnInit {
    stats: any = {};
    pending: any[] = [];

    statCards: any[] = [
        { icon: '👤', value: '0', label: 'Total Models' },
        { icon: '🏢', value: '0', label: 'Total Agents' },
        { icon: '✅', value: '0', label: 'Approved Models' },
        { icon: '⏳', value: '0', label: 'Pending Approvals' },
    ];

    navItems = [
        { label: 'Dashboard', route: '/admin/dashboard', icon: '🏠' },
        { label: 'Manage Users', route: '/admin/users', icon: '👥' },
        { label: 'Approvals', route: '/admin/approvals', icon: '✅' },
    ];

    constructor(private api: ApiService) { }

    ngOnInit() {
        this.api.getAdminStats().subscribe((s: any) => {
            this.statCards[0].value = s.totalModels;
            this.statCards[1].value = s.totalAgents;
            this.statCards[2].value = s.approvedModels;
            this.statCards[3].value = s.pendingApprovals;
        });
        this.api.getPendingProfiles().subscribe((d: any) => this.pending = d);
    }
}
