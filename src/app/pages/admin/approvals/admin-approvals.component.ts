import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ApiService } from '../../../services/api.service';
import { SidebarComponent } from '../../../components/sidebar/sidebar.component';

@Component({
    selector: 'app-admin-approvals',
    standalone: true,
    imports: [CommonModule, SidebarComponent],
    template: `
    <div class="dashboard-layout">
      <app-sidebar [navItems]="navItems" />
      <main class="main-content">
        <div class="page-header fade-in-up">
          <div><h1>Model Approvals</h1><p class="header-sub">Review and approve model registrations</p></div>
          <span class="badge badge-amber">{{ profiles.length }} Pending</span>
        </div>
        <div class="profiles-list fade-in-up">
          <div *ngIf="profiles.length === 0" class="empty">🎉 All profiles have been reviewed!</div>
          <div class="profile-row mc-card" *ngFor="let p of profiles">
            <div class="p-avatar">{{ p.user?.name?.[0] }}</div>
            <div class="p-details">
              <div class="p-name">{{ p.user?.name }}</div>
              <div class="p-email">{{ p.user?.email }}</div>
              <div class="p-meta">
                <span *ngIf="p.location">📍 {{ p.location }}</span>
                <span *ngIf="p.age">{{ p.age }} yrs</span>
                <span *ngIf="p.height">{{ p.height }}cm</span>
                <span *ngIf="p.experience">{{ p.experience }}</span>
              </div>
            </div>
            <div class="p-actions">
              <button class="btn-primary small" (click)="review(p, true)" [disabled]="p.processing">Approve ✓</button>
              <button class="btn-reject small" (click)="review(p, false)" [disabled]="p.processing">Reject ✕</button>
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
    .profiles-list { display: flex; flex-direction: column; gap: 1rem; }
    .profile-row { display: flex; align-items: center; gap: 1rem; padding: 1.25rem; }
    .p-avatar { width: 48px; height: 48px; border-radius: 50%; background: linear-gradient(135deg, var(--accent-dark), var(--accent)); display: grid; place-items: center; font-weight: 700; font-size: 1.25rem; flex-shrink: 0; }
    .p-details { flex: 1; }
    .p-name { font-weight: 700; }
    .p-email { font-size: 0.82rem; color: var(--text-secondary); }
    .p-meta { display: flex; gap: 0.75rem; font-size: 0.8rem; color: var(--text-secondary); margin-top: 0.3rem; flex-wrap: wrap; }
    .p-actions { display: flex; gap: 0.5rem; }
    .small { padding: 0.45rem 0.9rem; font-size: 0.82rem; }
    .btn-reject { padding: 0.45rem 0.9rem; font-size: 0.82rem; background: rgba(239,68,68,0.1); color: #f87171; border: 1.5px solid rgba(239,68,68,0.3); border-radius: 10px; cursor: pointer; transition: all 0.2s; }
    .btn-reject:hover { background: rgba(239,68,68,0.2); }
    .empty { text-align: center; padding: 4rem; color: var(--text-secondary); font-size: 1.1rem; }
  `]
})
export class AdminApprovalsComponent implements OnInit {
    profiles: any[] = [];

    navItems = [
        { label: 'Dashboard', route: '/admin/dashboard', icon: '🏠' },
        { label: 'Manage Users', route: '/admin/users', icon: '👥' },
        { label: 'Approvals', route: '/admin/approvals', icon: '✅' },
    ];

    constructor(private api: ApiService) { }

    ngOnInit() { this.api.getPendingProfiles().subscribe((d: any) => this.profiles = d); }

    review(profile: any, approved: boolean) {
        profile.processing = true;
        this.api.reviewProfile(profile._id, approved).subscribe({
            next: () => { this.profiles = this.profiles.filter(p => p._id !== profile._id); },
            error: () => { profile.processing = false; }
        });
    }
}
