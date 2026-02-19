import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ApiService } from '../../../services/api.service';
import { SidebarComponent } from '../../../components/sidebar/sidebar.component';

@Component({
    selector: 'app-model-portfolio',
    standalone: true,
    imports: [CommonModule, SidebarComponent],
    template: `
    <div class="dashboard-layout">
      <app-sidebar [navItems]="navItems" />
      <main class="main-content">
        <div class="page-header fade-in-up">
          <div>
            <h1>Portfolio</h1>
            <p class="header-sub">Showcase your best work to attract agencies</p>
          </div>
        </div>

        <!-- Upload zone -->
        <div class="mc-card upload-zone fade-in-up" (click)="fileInput.click()" (dragover)="$event.preventDefault()" (drop)="onDrop($event)">
          <div class="upload-inner">
            <div class="upload-icon">📸</div>
            <h3>Drag & Drop photos or click to browse</h3>
            <p>JPG, PNG, WEBP — Max 10 images at a time</p>
            <button class="btn-outline" type="button">Choose Files</button>
          </div>
          <input #fileInput type="file" multiple accept="image/*" style="display:none" (change)="onFileChange($event)">
        </div>

        <div *ngIf="uploading" class="uploading-msg">⏳ Uploading... please wait</div>

        <!-- Gallery -->
        <div class="gallery-grid fade-in-up">
          <div class="gallery-item mc-card" *ngFor="let img of images">
            <img [src]="img" [alt]="'Portfolio image'" loading="lazy">
            <button class="delete-btn" (click)="deleteImage(img)" title="Remove">✕</button>
          </div>
          <div *ngIf="images.length === 0 && !uploading" class="empty-gallery">
            <p>No images yet. Upload your first portfolio photo!</p>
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
    .upload-zone { padding: 0; overflow: hidden; margin-bottom: 2rem; cursor: pointer; border: 2px dashed var(--border); transition: all 0.3s; }
    .upload-zone:hover { border-color: var(--accent); background: rgba(168,85,247,0.05); }
    .upload-inner { padding: 3rem; text-align: center; }
    .upload-icon { font-size: 3rem; margin-bottom: 1rem; }
    .upload-inner h3 { font-size: 1.1rem; font-weight: 600; margin-bottom: 0.5rem; }
    .upload-inner p { color: var(--text-secondary); font-size: 0.9rem; margin-bottom: 1.25rem; }
    .uploading-msg { text-align: center; padding: 1rem; color: var(--accent-light); font-weight: 500; margin-bottom: 1rem; }
    .gallery-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(200px, 1fr)); gap: 1rem; }
    .gallery-item { position: relative; padding: 0; overflow: hidden; aspect-ratio: 3/4; border-radius: 16px; }
    .gallery-item img { width: 100%; height: 100%; object-fit: cover; display: block; transition: transform 0.3s; }
    .gallery-item:hover img { transform: scale(1.05); }
    .delete-btn {
      position: absolute; top: 8px; right: 8px;
      background: rgba(0,0,0,0.6); color: white; border: none;
      width: 28px; height: 28px; border-radius: 50%; cursor: pointer;
      display: grid; place-items: center; font-size: 0.8rem;
      opacity: 0; transition: opacity 0.2s;
    }
    .gallery-item:hover .delete-btn { opacity: 1; }
    .empty-gallery { grid-column: 1/-1; text-align: center; padding: 3rem; color: var(--text-secondary); }
  `]
})
export class ModelPortfolioComponent implements OnInit {
    images: string[] = [];
    uploading = false;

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
        this.api.getMyModelProfile().subscribe({ next: (p: any) => { this.images = p.portfolio || []; }, error: () => { } });
    }

    onDrop(e: DragEvent) { e.preventDefault(); if (e.dataTransfer?.files) this.upload(e.dataTransfer.files); }
    onFileChange(e: Event) { const files = (e.target as HTMLInputElement).files; if (files) this.upload(files); }

    upload(files: FileList) {
        this.uploading = true;
        const fd = new FormData();
        Array.from(files).forEach(f => fd.append('images', f));
        this.api.uploadPortfolio(fd).subscribe({
            next: (res: any) => { this.images = res.portfolio; this.uploading = false; },
            error: () => { this.uploading = false; }
        });
    }

    deleteImage(url: string) {
        this.api.deletePortfolioImage(url).subscribe({ next: () => { this.images = this.images.filter(i => i !== url); } });
    }
}
