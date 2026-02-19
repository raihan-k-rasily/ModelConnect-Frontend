import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ApiService } from '../../../services/api.service';
import { SidebarComponent } from '../../../components/sidebar/sidebar.component';

@Component({
    selector: 'app-agents-interested',
    standalone: true,
    imports: [CommonModule, SidebarComponent],
    template: `
    <div class="dashboard-layout">
      <app-sidebar [navItems]="navItems" />
      <main class="main-content">
        <div class="page-header fade-in-up">
          <div>
            <h1>Agents Interested</h1>
            <p class="header-sub">Agencies who shortlisted or viewed your profile</p>
          </div>
          <span class="badge badge-purple">{{ agents.length }} Agents</span>
        </div>

        <div *ngIf="loading" class="skeleton-grid">
          <div class="skeleton" style="height: 120px; border-radius: 16px;" *ngFor="let i of [1,2,3,4]"></div>
        </div>

        <div class="agents-grid fade-in-up" *ngIf="!loading">
          <div *ngIf="agents.length === 0" class="empty-state">No agents have shortlisted you yet. Keep your profile updated!</div>
          <div class="agent-card mc-card" *ngFor="let fav of agents">
            <div class="agent-avatar">{{ fav.agent?.name?.[0] }}</div>
            <div class="agent-info">
              <div class="agent-name">{{ fav.agent?.name }}</div>
              <div class="agent-email">{{ fav.agent?.email }}</div>
              <div class="agent-date">Shortlisted on {{ fav.createdAt | date:'mediumDate' }}</div>
            </div>
            <span class="badge badge-purple">⭐ Shortlisted</span>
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
    .skeleton-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; }
    .agents-grid { display: flex; flex-direction: column; gap: 1rem; }
    .agent-card { display: flex; align-items: center; gap: 1rem; padding: 1.25rem; }
    .agent-avatar { width: 48px; height: 48px; border-radius: 50%; background: linear-gradient(135deg, var(--accent-dark), var(--accent)); display: grid; place-items: center; font-weight: 700; font-size: 1.2rem; flex-shrink: 0; }
    .agent-info { flex: 1; }
    .agent-name { font-weight: 700; font-size: 1rem; }
    .agent-email { font-size: 0.85rem; color: var(--text-secondary); }
    .agent-date { font-size: 0.8rem; color: var(--text-secondary); margin-top: 0.2rem; }
    .empty-state { text-align: center; padding: 4rem; color: var(--text-secondary); }
  `]
})
export class AgentsInterestedComponent implements OnInit {
    agents: any[] = [];
    loading = true;

    navItems = [
        { label: 'Dashboard', route: '/model/dashboard', icon: '🏠' },
        { label: 'My Profile', route: '/model/profile', icon: '👤' },
        { label: 'Portfolio', route: '/model/portfolio', icon: '📸' },
        { label: 'Agents Interested', route: '/model/agents', icon: '🏢' },
        { label: 'Messages', route: '/model/messages', icon: '💬' },
        { label: 'Notifications', route: '/model/notifications', icon: '🔔' },
    ];

    constructor(private api: ApiService) { }

    ngOnInit() {
        this.api.getAgentsWhoShortlisted().subscribe({ next: (d: any) => { this.agents = d; this.loading = false; }, error: () => { this.loading = false; } });
    }
}
