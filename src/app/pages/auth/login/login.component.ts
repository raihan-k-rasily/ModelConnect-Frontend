import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../../services/auth.service';
import { CommonModule } from '@angular/common';

@Component({
    selector: 'app-login',
    standalone: true,
    imports: [CommonModule, ReactiveFormsModule, RouterLink],
    template: `
    <div class="auth-container">
      <div class="auth-left">
        <div class="hero-content fade-in-up">
          <div class="brand">
            <div class="brand-icon">M</div>
            <span>ModelConnect</span>
          </div>
          <h1>Where Talent Meets Opportunity</h1>
          <p>The premier platform connecting models with top agencies worldwide.</p>
          <div class="stats-row">
            <div class="stat"><span class="stat-num">2,400+</span><span>Models</span></div>
            <div class="stat"><span class="stat-num">340+</span><span>Agencies</span></div>
            <div class="stat"><span class="stat-num">98%</span><span>Success Rate</span></div>
          </div>
        </div>
      </div>

      <div class="auth-right">
        <div class="auth-card fade-in-up">
          <h2>Welcome back</h2>
          <p class="subtitle">Sign in to your account</p>

          <div *ngIf="error" class="error-alert">{{ error }}</div>

          <form [formGroup]="form" (ngSubmit)="onSubmit()">
            <div class="field">
              <label class="mc-label">Email Address</label>
              <input class="mc-input" type="email" formControlName="email" placeholder="you@example.com">
            </div>
            <div class="field">
              <label class="mc-label">Password</label>
              <input class="mc-input" type="password" formControlName="password" placeholder="••••••••">
            </div>
            <button class="btn-primary w-full" type="submit" [disabled]="loading">
              {{ loading ? 'Signing in...' : 'Sign In' }}
            </button>
          </form>

          <p class="switch-link">Don't have an account? <a routerLink="/register">Create one</a></p>
        </div>
      </div>
    </div>
  `,
    styles: [`
    .auth-container { display: grid; grid-template-columns: 1fr 1fr; min-height: 100vh; }
    .auth-left {
      background: linear-gradient(135deg, #0d0d1a 0%, #1a0a2e 50%, #0d0d1a 100%);
      display: flex; align-items: center; justify-content: center; padding: 3rem;
      position: relative; overflow: hidden;
    }
    .auth-left::before {
      content: ''; position: absolute; width: 600px; height: 600px; border-radius: 50%;
      background: radial-gradient(circle, rgba(168,85,247,0.15) 0%, transparent 70%);
      top: 50%; left: 50%; transform: translate(-50%,-50%);
    }
    .hero-content { position: relative; z-index: 1; max-width: 420px; }
    .brand { display: flex; align-items: center; gap: 0.75rem; margin-bottom: 2.5rem; }
    .brand-icon {
      width: 44px; height: 44px; background: linear-gradient(135deg, #7c3aed, #a855f7);
      border-radius: 12px; display: grid; place-items: center;
      font-weight: 800; font-size: 1.2rem; color: white;
    }
    .brand span { font-size: 1.4rem; font-weight: 800; }
    .hero-content h1 { font-size: 2.5rem; font-weight: 800; line-height: 1.2; margin-bottom: 1rem; }
    .hero-content p { color: var(--text-secondary); font-size: 1.05rem; margin-bottom: 2.5rem; }
    .stats-row { display: flex; gap: 2rem; }
    .stat { display: flex; flex-direction: column; gap: 0.2rem; }
    .stat-num { font-size: 1.5rem; font-weight: 800; background: linear-gradient(135deg, #c084fc, #f59e0b); -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text; }
    .stat span:last-child { font-size: 0.8rem; color: var(--text-secondary); }
    .auth-right { display: flex; align-items: center; justify-content: center; padding: 2rem; background: var(--bg-primary); }
    .auth-card { width: 100%; max-width: 420px; }
    .auth-card h2 { font-size: 1.75rem; font-weight: 800; margin-bottom: 0.4rem; }
    .subtitle { color: var(--text-secondary); margin-bottom: 2rem; }
    .error-alert { background: rgba(239,68,68,0.1); border: 1px solid rgba(239,68,68,0.3); color: #f87171; padding: 0.75rem 1rem; border-radius: 10px; margin-bottom: 1rem; font-size: 0.9rem; }
    .field { margin-bottom: 1.25rem; }
    .w-full { width: 100%; margin-top: 0.5rem; }
    .switch-link { text-align: center; margin-top: 1.5rem; color: var(--text-secondary); font-size: 0.9rem; }
    .switch-link a { color: var(--accent-light); text-decoration: none; font-weight: 600; }
    @media (max-width: 768px) { .auth-container { grid-template-columns: 1fr; } .auth-left { display: none; } }
  `]
})
export class LoginComponent {
    form: FormGroup;
    loading = false;
    error = '';

    constructor(private fb: FormBuilder, private auth: AuthService, private router: Router) {
        this.form = this.fb.group({
            email: ['', [Validators.required, Validators.email]],
            password: ['', Validators.required]
        });
    }

    onSubmit() {
        if (this.form.invalid) return;
        this.loading = true; this.error = '';
        this.auth.login(this.form.value).subscribe({
            next: (user) => {
                const routes: Record<string, string> = { model: '/model/dashboard', agent: '/agent/dashboard', admin: '/admin/dashboard' };
                this.router.navigate([routes[user.role]]);
            },
            error: (err) => { this.error = err.error?.message ?? 'Login failed'; this.loading = false; }
        });
    }
}
