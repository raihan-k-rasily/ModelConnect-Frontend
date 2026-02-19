import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { ApiService } from '../../../services/api.service';
import { SidebarComponent } from '../../../components/sidebar/sidebar.component';

@Component({
  selector: 'app-search-models',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, SidebarComponent],
  template: `
    <div class="dashboard-layout">
      <app-sidebar [navItems]="navItems" />
      <main class="main-content">
        <div class="page-header fade-in-up">
          <div><h1>Search Models</h1><p class="header-sub">Find the perfect talent for your agency</p></div>
          <span class="badge badge-purple">{{ total }} Results</span>
        </div>

        <!-- Filters -->
        <form [formGroup]="filterForm" (ngSubmit)="search()" class="mc-card filter-bar fade-in-up">
          <div class="filters">
            <div class="filter-field">
              <label class="mc-label">Location</label>
              <input class="mc-input" formControlName="location" placeholder="Mumbai, Delhi...">
            </div>
            <div class="filter-field">
              <label class="mc-label">Category</label>
              <select class="mc-input" formControlName="category">
                <option value="">All Categories</option>
                <option>Fashion</option><option>Commercial</option><option>Fitness</option>
                <option>Editorial</option><option>Runway</option><option>Bridal</option>
              </select>
            </div>
            <div class="filter-field">
              <label class="mc-label">Min Height (cm)</label>
              <input class="mc-input" type="number" formControlName="minHeight" placeholder="160">
            </div>
            <div class="filter-field">
              <label class="mc-label">Max Height (cm)</label>
              <input class="mc-input" type="number" formControlName="maxHeight" placeholder="185">
            </div>
            <div class="filter-field">
              <label class="mc-label">Experience</label>
              <select class="mc-input" formControlName="experience">
                <option value="">Any</option>
                <option>Beginner</option><option>Intermediate</option><option>Professional</option><option>Expert</option>
              </select>
            </div>
          </div>
          <div class="filter-actions">
            <button class="btn-outline" type="button" (click)="clearFilters()">Clear</button>
            <button class="btn-primary" type="submit" [disabled]="loading">{{ loading ? 'Searching...' : 'Search' }}</button>
          </div>
        </form>

        <!-- Results Grid -->
        <div *ngIf="loading" class="results-grid">
          <div class="skeleton" style="height: 340px; border-radius: 16px;" *ngFor="let i of [1,2,3,4,5,6]"></div>
        </div>

        <div class="results-grid fade-in-up" *ngIf="!loading">
          <div *ngIf="models.length === 0" class="no-results">No models found. Try adjusting your filters.</div>
          <div class="model-card mc-card" *ngFor="let m of models">
            <div class="card-photo" *ngIf="m.portfolio?.[0]">
              <img [src]="m.portfolio[0]" [alt]="m.user?.name" loading="lazy">
            </div>
            <div class="card-photo no-photo" *ngIf="!m.portfolio?.[0]">
              <span>{{ m.user?.name?.[0] }}</span>
            </div>
            <div class="card-body">
              <div class="model-name">{{ m.user?.name }}</div>
              <div class="model-meta">
                <span *ngIf="m.location">📍 {{ m.location }}</span>
                <span *ngIf="m.height">↕ {{ m.height }}cm</span>
              </div>
              <div class="model-tags">
                <span class="badge badge-purple" *ngFor="let s of (m.skills || []).slice(0,2)">{{ s }}</span>
              </div>
              <div class="card-actions">
                <button class="btn-outline small" (click)="favorite(m)" [class.faved]="favMap[m.user?._id]">
                  {{ favMap[m.user?._id] ? '⭐ Saved' : '☆ Shortlist' }}
                </button>
              </div>
            </div>
          </div>
        </div>

        <!-- Pagination -->
        <div class="pagination" *ngIf="totalPages > 1">
          <button [disabled]="page <= 1" (click)="changePage(page-1)" class="btn-outline small">← Prev</button>
          <span>{{ page }} / {{ totalPages }}</span>
          <button [disabled]="page >= totalPages" (click)="changePage(page+1)" class="btn-primary small">Next →</button>
        </div>
      </main>
    </div>
  `,
  styles: [`
    .main-content { flex: 1; padding: 2rem; overflow-y: auto; }
    .page-header { display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 1.5rem; }
    .page-header h1 { font-size: 1.6rem; font-weight: 800; }
    .header-sub { color: var(--text-secondary); margin-top: 0.25rem; }
    .filter-bar { padding: 1.5rem; margin-bottom: 2rem; }
    .filters { display: grid; grid-template-columns: repeat(auto-fit, minmax(180px, 1fr)); gap: 1rem; margin-bottom: 1rem; }
    .filter-actions { display: flex; gap: 0.75rem; justify-content: flex-end; }
    .results-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(200px, 1fr)); gap: 1.25rem; margin-bottom: 2rem; }
    .no-results { grid-column: 1/-1; text-align: center; padding: 4rem; color: var(--text-secondary); }
    .model-card { overflow: hidden; padding: 0; }
    .card-photo { aspect-ratio: 3/4; overflow: hidden; }
    .card-photo img { width: 100%; height: 100%; object-fit: cover; transition: transform 0.4s; }
    .model-card:hover .card-photo img { transform: scale(1.05); }
    .no-photo { display: grid; place-items: center; background: linear-gradient(135deg, var(--accent-dark), var(--accent)); }
    .no-photo span { font-size: 3rem; font-weight: 800; color: white; }
    .card-body { padding: 1rem; }
    .model-name { font-weight: 700; font-size: 0.95rem; margin-bottom: 0.35rem; }
    .model-meta { font-size: 0.8rem; color: var(--text-secondary); display: flex; gap: 0.5rem; flex-wrap: wrap; margin-bottom: 0.5rem; }
    .model-tags { display: flex; gap: 0.4rem; flex-wrap: wrap; margin-bottom: 0.75rem; }
    .card-actions { display: flex; gap: 0.5rem; }
    .small { padding: 0.4rem 0.85rem; font-size: 0.8rem; }
    .faved { background: rgba(168,85,247,0.15); color: var(--accent-light); border-color: var(--accent); }
    .pagination { display: flex; align-items: center; justify-content: center; gap: 1rem; padding: 1.5rem 0; }
    select.mc-input { background: rgba(255,255,255,0.04); }
  `]
})
export class SearchModelsComponent implements OnInit {
  filterForm: FormGroup;
  models: any[] = [];
  total = 0;
  totalPages = 1;
  page = 1;
  loading = false;
  favMap: Record<string, boolean> = {};

  navItems = [
    { label: 'Dashboard', route: '/agent/dashboard', icon: '🏠' },
    { label: 'Search Models', route: '/agent/search', icon: '🔍' },
    { label: 'Shortlist', route: '/agent/shortlist', icon: '⭐' },
    { label: 'Agency Profile', route: '/agent/profile', icon: '🏢' },
    { label: 'Messages', route: '/agent/messages', icon: '💬' },
    { label: 'Notifications', route: '/agent/notifications', icon: '🔔' },
  ];

  constructor(private fb: FormBuilder, private api: ApiService) {
    this.filterForm = this.fb.group({ location: [''], category: [''], minHeight: [''], maxHeight: [''], experience: [''] });
  }

  ngOnInit() {
    this.search();
    this.api.getMyFavorites().subscribe((favs: any) => {
      favs.forEach((f: any) => { if (f.model?._id) this.favMap[f.model._id] = true; });
    });
  }

  search() {
    this.loading = true;
    const params: any = { page: this.page, limit: 12 };
    const val = this.filterForm.value;
    Object.keys(val).forEach(k => { if (val[k]) params[k] = val[k]; });
    this.api.searchModels(params).subscribe({
      next: (d: any) => { this.models = d.profiles; this.total = d.total; this.totalPages = d.totalPages; this.loading = false; },
      error: () => { this.loading = false; }
    });
  }

  clearFilters() { this.filterForm.reset(); this.page = 1; this.search(); }
  changePage(p: number) { this.page = p; this.search(); }

  favorite(m: any) {
    const id = m.user?._id;
    if (!id) return;
    if (this.favMap[id]) {
      this.api.removeFavorite(id).subscribe(() => { delete this.favMap[id]; });
    } else {
      this.api.addFavorite(id).subscribe(() => { this.favMap[id] = true; });
    }
  }
}
