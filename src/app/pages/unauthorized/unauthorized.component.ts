import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
    selector: 'app-unauthorized',
    standalone: true,
    imports: [CommonModule, RouterLink],
    template: `
    <div class="unauth-page">
      <div class="unauth-content">
        <div class="lock-icon">🔐</div>
        <h1>Access Denied</h1>
        <p>You don't have permission to view this page.</p>
        <a routerLink="/login" class="btn-primary">Back to Login</a>
      </div>
    </div>
  `,
    styles: [`
    .unauth-page { min-height: 100vh; display: grid; place-items: center; background: var(--bg-primary); }
    .unauth-content { text-align: center; }
    .lock-icon { font-size: 5rem; margin-bottom: 1rem; }
    h1 { font-size: 2.5rem; font-weight: 800; margin-bottom: 0.75rem; }
    p { color: var(--text-secondary); margin-bottom: 2rem; font-size: 1.05rem; }
  `]
})
export class UnauthorizedComponent { }
