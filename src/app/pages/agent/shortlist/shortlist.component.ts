import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ApiService } from '../../../services/api.service';
import { SidebarComponent } from '../../../components/sidebar/sidebar.component';

@Component({
    selector: 'app-shortlist',
    standalone: true,
    imports: [CommonModule, SidebarComponent],
    template: `
    <div class="dashboard-layout">
      <app-sidebar [navItems]="navItems" />
      <main class="main-content">
        <div class="page-header fade-in-up">
          <div><h1>My Shortlist</h1><p class="header-sub">Models you've saved for consideration</p></div>
          <span class="badge badge-purple">{{ favorites.length }} Models</span>
        </div>
        <div class="shortlist-grid fade-in-up">
          <div *ngIf="favorites.length === 0" class="empty-state">No models shortlisted yet. Go to Search to discover talent.</div>
          <div class="fav-card mc-card" *ngFor="let fav of favorites">
            <div class="fav-avatar">{{ fav.model?.name?.[0] }}</div>
            <div class="fav-info">
              <div class="fav-name">{{ fav.model?.name }}</div>
              <div class="fav-email">{{ fav.model?.email }}</div>
              <div class="fav-date">Added {{ fav.createdAt | date:'mediumDate' }}</div>
            </div>
            <button class="btn-outline small" (click)="remove(fav)">✕ Remove</button>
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
    .shortlist-grid { display: flex; flex-direction: column; gap: 1rem; }
    .fav-card { display: flex; align-items: center; gap: 1rem; padding: 1.25rem; }
    .fav-avatar { width: 48px; height: 48px; border-radius: 50%; background: linear-gradient(135deg, var(--accent-dark), var(--accent)); display: grid; place-items: center; font-weight: 700; font-size: 1.2rem; flex-shrink: 0; }
    .fav-info { flex: 1; }
    .fav-name { font-weight: 700; }
    .fav-email, .fav-date { font-size: 0.82rem; color: var(--text-secondary); }
    .small { padding: 0.4rem 0.85rem; font-size: 0.8rem; }
    .empty-state { text-align: center; padding: 4rem; color: var(--text-secondary); }
  `]
})
export class ShortlistComponent implements OnInit {
    favorites: any[] = [];

    navItems = [
        { label: 'Dashboard', route: '/agent/dashboard', icon: '🏠' },
        { label: 'Search Models', route: '/agent/search', icon: '🔍' },
        { label: 'Shortlist', route: '/agent/shortlist', icon: '⭐' },
        { label: 'Agency Profile', route: '/agent/profile', icon: '🏢' },
        { label: 'Messages', route: '/agent/messages', icon: '💬' },
        { label: 'Notifications', route: '/agent/notifications', icon: '🔔' },
    ];

    constructor(private api: ApiService) { }

    ngOnInit() { this.api.getMyFavorites().subscribe((d: any) => this.favorites = d); }

    remove(fav: any) {
        this.api.removeFavorite(fav.model?._id).subscribe(() => {
            this.favorites = this.favorites.filter(f => f._id !== fav._id);
        });
    }
}
