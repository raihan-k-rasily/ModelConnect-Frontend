import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ApiService } from '../../../services/api.service';
import { AuthService } from '../../../services/auth.service';
import { SidebarComponent } from '../../../components/sidebar/sidebar.component';

@Component({
    selector: 'app-notifications',
    standalone: true,
    imports: [CommonModule, SidebarComponent],
    template: `
    <div class="dashboard-layout">
      <app-sidebar [navItems]="navItems" />
      <main class="main-content">
        <div class="page-header fade-in-up">
          <div><h1>Notifications</h1><p class="header-sub">Stay on top of your activity</p></div>
          <button class="btn-outline" (click)="markAllRead()" *ngIf="unread > 0">Mark all read ({{ unread }})</button>
        </div>
        <div class="notif-list fade-in-up">
          <div *ngIf="notifications.length === 0" class="empty">No notifications yet</div>
          <div class="notif-card mc-card" *ngFor="let n of notifications" [class.unread]="!n.isRead">
            <div class="notif-avatar">{{ n.from?.name?.[0] || '📢' }}</div>
            <div class="notif-body">
              <div class="notif-msg">{{ n.message }}</div>
              <div class="notif-meta">
                <span class="badge badge-purple">{{ n.type }}</span>
                <span class="notif-time">{{ n.createdAt | date:'medium' }}</span>
              </div>
            </div>
            <div class="unread-dot" *ngIf="!n.isRead"></div>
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
    .notif-list { display: flex; flex-direction: column; gap: 0.75rem; }
    .notif-card { display: flex; align-items: flex-start; gap: 1rem; padding: 1.25rem; position: relative; }
    .notif-card.unread { border-left: 3px solid var(--accent); }
    .notif-avatar { width: 44px; height: 44px; border-radius: 50%; background: linear-gradient(135deg, var(--accent-dark), var(--accent)); display: grid; place-items: center; font-weight: 700; font-size: 1.1rem; flex-shrink: 0; }
    .notif-body { flex: 1; }
    .notif-msg { font-weight: 500; margin-bottom: 0.4rem; }
    .notif-meta { display: flex; align-items: center; gap: 0.75rem; }
    .notif-time { font-size: 0.78rem; color: var(--text-secondary); }
    .unread-dot { width: 10px; height: 10px; border-radius: 50%; background: var(--accent); flex-shrink: 0; margin-top: 4px; }
    .empty { text-align: center; padding: 4rem; color: var(--text-secondary); }
  `]
})
export class NotificationsComponent implements OnInit {
    notifications: any[] = [];
    navItems: any[] = [];
    get unread() { return this.notifications.filter(n => !n.isRead).length; }

    constructor(private api: ApiService, private auth: AuthService) { }

    ngOnInit() {
        const role = this.auth.role;
        this.navItems = role === 'model' ? [
            { label: 'Dashboard', route: '/model/dashboard', icon: '🏠' },
            { label: 'My Profile', route: '/model/profile', icon: '👤' },
            { label: 'Portfolio', route: '/model/portfolio', icon: '📸' },
            { label: 'Agents Interested', route: '/model/agents', icon: '🏢' },
            { label: 'Messages', route: '/model/messages', icon: '💬' },
            { label: 'Notifications', route: '/model/notifications', icon: '🔔' },
        ] : [
            { label: 'Dashboard', route: '/agent/dashboard', icon: '🏠' },
            { label: 'Search Models', route: '/agent/search', icon: '🔍' },
            { label: 'Shortlist', route: '/agent/shortlist', icon: '⭐' },
            { label: 'Agency Profile', route: '/agent/profile', icon: '🏢' },
            { label: 'Messages', route: '/agent/messages', icon: '💬' },
            { label: 'Notifications', route: '/agent/notifications', icon: '🔔' },
        ];
        this.api.getNotifications().subscribe((d: any) => this.notifications = d);
    }

    markAllRead() { this.api.markAllRead().subscribe(() => this.notifications.forEach(n => n.isRead = true)); }
}
