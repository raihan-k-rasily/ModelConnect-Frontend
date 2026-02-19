import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup } from '@angular/forms';
import { ApiService } from '../../../services/api.service';
import { AuthService } from '../../../services/auth.service';
import { SidebarComponent } from '../../../components/sidebar/sidebar.component';

@Component({
    selector: 'app-model-profile',
    standalone: true,
    imports: [CommonModule, ReactiveFormsModule, SidebarComponent],
    template: `
    <div class="dashboard-layout">
      <app-sidebar [navItems]="navItems" />
      <main class="main-content">
        <div class="page-header fade-in-up">
          <div>
            <h1>My Profile</h1>
            <p class="header-sub">Keep your profile updated to attract agents</p>
          </div>
          <span class="badge" [class.badge-green]="profile?.isApproved" [class.badge-amber]="!profile?.isApproved">
            {{ profile?.isApproved ? '✓ Approved' : '⏳ Pending Approval' }}
          </span>
        </div>

        <div class="profile-layout fade-in-up">
          <form [formGroup]="profileForm" (ngSubmit)="save()" class="mc-card profile-form">
            <h3>Personal Details</h3>
            <div class="form-grid">
              <div class="field">
                <label class="mc-label">Age</label>
                <input class="mc-input" type="number" formControlName="age" placeholder="25">
              </div>
              <div class="field">
                <label class="mc-label">Gender</label>
                <select class="mc-input" formControlName="gender">
                  <option value="">Select...</option>
                  <option>Male</option><option>Female</option><option>Other</option>
                </select>
              </div>
              <div class="field">
                <label class="mc-label">Height (cm)</label>
                <input class="mc-input" type="number" formControlName="height" placeholder="170">
              </div>
              <div class="field">
                <label class="mc-label">Weight (kg)</label>
                <input class="mc-input" type="number" formControlName="weight" placeholder="60">
              </div>
              <div class="field full">
                <label class="mc-label">Location</label>
                <input class="mc-input" formControlName="location" placeholder="Mumbai, India">
              </div>
              <div class="field full">
                <label class="mc-label">Bio / Introduction</label>
                <textarea class="mc-input" rows="3" formControlName="bio" placeholder="Tell agents about yourself..."></textarea>
              </div>
              <div class="field full">
                <label class="mc-label">Experience Level</label>
                <select class="mc-input" formControlName="experience">
                  <option value="">Select...</option>
                  <option>Beginner</option><option>Intermediate</option><option>Professional</option><option>Expert</option>
                </select>
              </div>
              <div class="field full">
                <label class="mc-label">Categories / Skills (comma separated)</label>
                <input class="mc-input" formControlName="skillsInput" placeholder="Fashion, Commercial, Fitness">
              </div>
            </div>
            <div *ngIf="saved" class="success-msg">✓ Profile saved successfully!</div>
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
    .profile-form h3 { font-size: 1.1rem; font-weight: 700; margin-bottom: 1.5rem; }
    .form-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; margin-bottom: 1.5rem; }
    .field.full { grid-column: 1 / -1; }
    select.mc-input { background: rgba(255,255,255,0.04); }
    textarea.mc-input { resize: vertical; }
    .success-msg { background: rgba(34,197,94,0.1); border: 1px solid rgba(34,197,94,0.3); color: #4ade80; padding: 0.65rem 1rem; border-radius: 8px; margin-bottom: 1rem; font-size: 0.9rem; }
  `]
})
export class ModelProfileComponent implements OnInit {
    profileForm: FormGroup;
    profile: any = null;
    loading = false;
    saved = false;

    navItems = [
        { label: 'Dashboard', route: '/model/dashboard', icon: '🏠' },
        { label: 'My Profile', route: '/model/profile', icon: '👤' },
        { label: 'Portfolio', route: '/model/portfolio', icon: '📸' },
        { label: 'Agents Interested', route: '/model/agents', icon: '🏢' },
        { label: 'Messages', route: '/model/messages', icon: '💬' },
        { label: 'Notifications', route: '/model/notifications', icon: '🔔' },
    ];

    constructor(private fb: FormBuilder, private api: ApiService) {
        this.profileForm = this.fb.group({
            age: [''], gender: [''], height: [''], weight: [''],
            location: [''], bio: [''], experience: [''], skillsInput: ['']
        });
    }

    ngOnInit() {
        this.api.getMyModelProfile().subscribe({
            next: (p: any) => {
                this.profile = p;
                this.profileForm.patchValue({ ...p, skillsInput: (p.skills || []).join(', ') });
            },
            error: () => { }
        });
    }

    save() {
        this.loading = true;
        const val = this.profileForm.value;
        const payload = { ...val, skills: val.skillsInput.split(',').map((s: string) => s.trim()).filter(Boolean) };
        delete payload.skillsInput;
        this.api.upsertModelProfile(payload).subscribe({
            next: (p: any) => { this.profile = p; this.loading = false; this.saved = true; setTimeout(() => this.saved = false, 3000); },
            error: () => { this.loading = false; }
        });
    }
}
