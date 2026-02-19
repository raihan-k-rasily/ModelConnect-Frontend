import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup } from '@angular/forms';
import { ApiService } from '../../../services/api.service';
import { SidebarComponent } from '../../../components/sidebar/sidebar.component';

@Component({
    selector: 'app-agent-profile',
    standalone: true,
    imports: [CommonModule, ReactiveFormsModule, SidebarComponent],
    template: `
    <div class="dashboard-layout">
      <app-sidebar [navItems]="navItems" />
      <main class="main-content">
        <div class="page-header fade-in-up">
          <div><h1>Agency Profile</h1><p class="header-sub">Your agency details are visible to models</p></div>
        </div>
        <div class="mc-card profile-form fade-in-up">
          <form [formGroup]="form" (ngSubmit)="save()">
            <div class="form-grid">
              <div class="field full"><label class="mc-label">Agency Name</label><input class="mc-input" formControlName="agencyName" placeholder="Elite Models Inc."></div>
              <div class="field full"><label class="mc-label">Location</label><input class="mc-input" formControlName="location" placeholder="Mumbai, India"></div>
              <div class="field"><label class="mc-label">Contact Number</label><input class="mc-input" formControlName="contactNumber" placeholder="+91 98765 43210"></div>
              <div class="field"><label class="mc-label">Website</label><input class="mc-input" formControlName="website" placeholder="https://youragency.com"></div>
              <div class="field full"><label class="mc-label">Agency Description</label><textarea class="mc-input" rows="4" formControlName="description" placeholder="Tell models about your agency..."></textarea></div>
            </div>
            <div *ngIf="saved" class="success-msg">✓ Agency profile saved!</div>
            <button class="btn-primary" type="submit" [disabled]="loading">{{ loading ? 'Saving...' : 'Save Profile' }}</button>
          </form>
        </div>
      </main>
    </div>
  `,
    styles: [`
    .main-content { flex: 1; padding: 2rem; overflow-y: auto; }
    .page-header { display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 2rem; }
    .page-header h1 { font-size: 1.6rem; font-weight: 800; }
    .header-sub { color: var(--text-secondary); margin-top: 0.25rem; }
    .profile-form { padding: 2rem; }
    .form-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; margin-bottom: 1.5rem; }
    .field.full { grid-column: 1/-1; }
    textarea.mc-input { resize: vertical; }
    .success-msg { background: rgba(34,197,94,0.1); border: 1px solid rgba(34,197,94,0.3); color: #4ade80; padding: 0.65rem 1rem; border-radius: 8px; margin-bottom: 1rem; font-size: 0.9rem; }
  `]
})
export class AgentProfileComponent implements OnInit {
    form: FormGroup;
    loading = false; saved = false;

    navItems = [
        { label: 'Dashboard', route: '/agent/dashboard', icon: '🏠' },
        { label: 'Search Models', route: '/agent/search', icon: '🔍' },
        { label: 'Shortlist', route: '/agent/shortlist', icon: '⭐' },
        { label: 'Agency Profile', route: '/agent/profile', icon: '🏢' },
        { label: 'Messages', route: '/agent/messages', icon: '💬' },
        { label: 'Notifications', route: '/agent/notifications', icon: '🔔' },
    ];

    constructor(private fb: FormBuilder, private api: ApiService) {
        this.form = this.fb.group({ agencyName: [''], location: [''], contactNumber: [''], website: [''], description: [''] });
    }

    ngOnInit() {
        this.api.getMyAgentProfile().subscribe({ next: (p: any) => this.form.patchValue(p), error: () => { } });
    }

    save() {
        this.loading = true;
        this.api.upsertAgentProfile(this.form.value).subscribe({
            next: () => { this.loading = false; this.saved = true; setTimeout(() => this.saved = false, 3000); },
            error: () => { this.loading = false; }
        });
    }
}
