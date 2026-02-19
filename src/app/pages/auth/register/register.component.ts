import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../../services/auth.service';
import { CommonModule } from '@angular/common';

@Component({
    selector: 'app-register',
    standalone: true,
    imports: [CommonModule, ReactiveFormsModule, RouterLink],
    template: `
    <div class="auth-container">
      <div class="auth-left">
        <div class="hero-content">
          <div class="brand">
            <div class="brand-icon">M</div>
            <span>ModelConnect</span>
          </div>
          <h1>Join the Elite Network</h1>
          <p>Whether you're a model looking to grow or an agency seeking talent — you're in the right place.</p>
          <div class="role-cards">
            <div class="role-card" [class.selected]="form.get('role')?.value === 'model'" (click)="setRole('model')">
              <div class="role-icon">👤</div>
              <div>
                <div class="role-name">Model</div>
                <div class="role-desc">Create portfolio, connect with agencies</div>
              </div>
            </div>
            <div class="role-card" [class.selected]="form.get('role')?.value === 'agent'" (click)="setRole('agent')">
              <div class="role-icon">🏢</div>
              <div>
                <div class="role-name">Agency</div>
                <div class="role-desc">Discover & hire top models</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div class="auth-right">
        <div class="auth-card fade-in-up">
          <h2>Create Account</h2>
          <p class="subtitle">Start your journey today</p>

          <div *ngIf="error" class="error-alert">{{ error }}</div>
          <div *ngIf="success" class="success-alert">{{ success }}</div>

          <form [formGroup]="form" (ngSubmit)="onSubmit()">
            <div class="field">
              <label class="mc-label">Full Name</label>
              <input class="mc-input" type="text" formControlName="name" placeholder="Your full name">
            </div>
            <div class="field">
              <label class="mc-label">Email Address</label>
              <input class="mc-input" type="email" formControlName="email" placeholder="you@example.com">
            </div>
            <div class="field">
              <label class="mc-label">Password</label>
              <input class="mc-input" type="password" formControlName="password" placeholder="At least 6 characters">
            </div>
            <div class="field">
              <label class="mc-label">I am a...</label>
              <div class="role-select">
                <button type="button" [class.active]="form.get('role')?.value === 'model'" (click)="setRole('model')">Model</button>
                <button type="button" [class.active]="form.get('role')?.value === 'agent'" (click)="setRole('agent')">Agent / Agency</button>
              </div>
            </div>
            <button class="btn-primary w-full" type="submit" [disabled]="loading">
              {{ loading ? 'Creating account...' : 'Create Account' }}
            </button>
          </form>
          <p class="switch-link">Already have an account? <a routerLink="/login">Sign in</a></p>
        </div>
      </div>
    </div>
  `,
    styles: [`
    .auth-container { display: grid; grid-template-columns: 1fr 1fr; min-height: 100vh; }
    .auth-left {
      background: linear-gradient(135deg, #0d0d1a 0%, #1a0a2e 50%, #0d0d1a 100%);
      display: flex; align-items: center; justify-content: center; padding: 3rem;
    }
    .hero-content { max-width: 420px; }
    .brand { display: flex; align-items: center; gap: 0.75rem; margin-bottom: 2.5rem; }
    .brand-icon {
      width: 44px; height: 44px; background: linear-gradient(135deg, #7c3aed, #a855f7);
      border-radius: 12px; display: grid; place-items: center;
      font-weight: 800; font-size: 1.2rem; color: white;
    }
    .brand span { font-size: 1.4rem; font-weight: 800; }
    .hero-content h1 { font-size: 2.2rem; font-weight: 800; line-height: 1.2; margin-bottom: 1rem; }
    .hero-content > p { color: var(--text-secondary); margin-bottom: 2rem; }
    .role-cards { display: flex; flex-direction: column; gap: 0.75rem; }
    .role-card {
      display: flex; align-items: center; gap: 1rem;
      background: var(--bg-card); border: 1.5px solid var(--border);
      border-radius: 12px; padding: 1rem 1.25rem; cursor: pointer; transition: all 0.2s;
    }
    .role-card.selected { border-color: var(--accent); background: rgba(168,85,247,0.1); }
    .role-icon { font-size: 1.5rem; }
    .role-name { font-weight: 600; font-size: 0.95rem; }
    .role-desc { font-size: 0.8rem; color: var(--text-secondary); }
    .auth-right { display: flex; align-items: center; justify-content: center; padding: 2rem; background: var(--bg-primary); }
    .auth-card { width: 100%; max-width: 420px; }
    .auth-card h2 { font-size: 1.75rem; font-weight: 800; margin-bottom: 0.4rem; }
    .subtitle { color: var(--text-secondary); margin-bottom: 2rem; }
    .error-alert { background: rgba(239,68,68,0.1); border: 1px solid rgba(239,68,68,0.3); color: #f87171; padding: 0.75rem 1rem; border-radius: 10px; margin-bottom: 1rem; font-size: 0.9rem; }
    .success-alert { background: rgba(34,197,94,0.1); border: 1px solid rgba(34,197,94,0.3); color: #4ade80; padding: 0.75rem 1rem; border-radius: 10px; margin-bottom: 1rem; font-size: 0.9rem; }
    .field { margin-bottom: 1.25rem; }
    .role-select { display: flex; gap: 0.5rem; }
    .role-select button { flex: 1; padding: 0.65rem; border-radius: 10px; border: 1.5px solid var(--border); background: transparent; color: var(--text-secondary); cursor: pointer; font-size: 0.9rem; transition: all 0.2s; }
    .role-select button.active { border-color: var(--accent); color: var(--accent-light); background: rgba(168,85,247,0.1); }
    .w-full { width: 100%; margin-top: 0.5rem; }
    .switch-link { text-align: center; margin-top: 1.5rem; color: var(--text-secondary); font-size: 0.9rem; }
    .switch-link a { color: var(--accent-light); text-decoration: none; font-weight: 600; }
    @media (max-width: 768px) { .auth-container { grid-template-columns: 1fr; } .auth-left { display: none; } }
  `]
})
export class RegisterComponent {
    form: FormGroup;
    loading = false;
    error = '';
    success = '';

    constructor(private fb: FormBuilder, private auth: AuthService, private router: Router) {
        this.form = this.fb.group({
            name: ['', Validators.required],
            email: ['', [Validators.required, Validators.email]],
            password: ['', [Validators.required, Validators.minLength(6)]],
            role: ['model', Validators.required]
        });
    }

    setRole(role: string) { this.form.patchValue({ role }); }

    onSubmit() {
        if (this.form.invalid) return;
        this.loading = true; this.error = ''; this.success = '';
        this.auth.register(this.form.value).subscribe({
            next: (user) => {
                const routes: Record<string, string> = { model: '/model/dashboard', agent: '/agent/dashboard', admin: '/admin/dashboard' };
                this.router.navigate([routes[user.role]]);
            },
            error: (err) => { this.error = err.error?.message ?? 'Registration failed'; this.loading = false; }
        });
    }
}
