import { Routes } from '@angular/router';
import { authGuard, roleGuard, guestGuard } from './guards/auth.guard';

export const routes: Routes = [
    { path: '', redirectTo: '/login', pathMatch: 'full' },

    // Auth
    { path: 'login', loadComponent: () => import('./pages/auth/login/login.component').then(m => m.LoginComponent), canActivate: [guestGuard] },
    { path: 'register', loadComponent: () => import('./pages/auth/register/register.component').then(m => m.RegisterComponent), canActivate: [guestGuard] },
    { path: 'unauthorized', loadComponent: () => import('./pages/unauthorized/unauthorized.component').then(m => m.UnauthorizedComponent) },

    // Model routes
    {
        path: 'model',
        canActivate: [roleGuard(['model'])],
        children: [
            { path: 'dashboard', loadComponent: () => import('./pages/model/dashboard/model-dashboard.component').then(m => m.ModelDashboardComponent) },
            { path: 'profile', loadComponent: () => import('./pages/model/profile/model-profile.component').then(m => m.ModelProfileComponent) },
            { path: 'portfolio', loadComponent: () => import('./pages/model/portfolio/model-portfolio.component').then(m => m.ModelPortfolioComponent) },
            { path: 'agents', loadComponent: () => import('./pages/model/agents/agents-interested.component').then(m => m.AgentsInterestedComponent) },
            { path: 'messages', loadComponent: () => import('./pages/shared/messages/messages.component').then(m => m.MessagesComponent) },
            { path: 'notifications', loadComponent: () => import('./pages/shared/notifications/notifications.component').then(m => m.NotificationsComponent) },
            { path: '', redirectTo: 'dashboard', pathMatch: 'full' }
        ]
    },

    // Agent routes
    {
        path: 'agent',
        canActivate: [roleGuard(['agent'])],
        children: [
            { path: 'dashboard', loadComponent: () => import('./pages/agent/dashboard/agent-dashboard.component').then(m => m.AgentDashboardComponent) },
            { path: 'profile', loadComponent: () => import('./pages/agent/profile/agent-profile.component').then(m => m.AgentProfileComponent) },
            { path: 'search', loadComponent: () => import('./pages/agent/search/search-models.component').then(m => m.SearchModelsComponent) },
            { path: 'shortlist', loadComponent: () => import('./pages/agent/shortlist/shortlist.component').then(m => m.ShortlistComponent) },
            { path: 'messages', loadComponent: () => import('./pages/shared/messages/messages.component').then(m => m.MessagesComponent) },
            { path: 'notifications', loadComponent: () => import('./pages/shared/notifications/notifications.component').then(m => m.NotificationsComponent) },
            { path: '', redirectTo: 'dashboard', pathMatch: 'full' }
        ]
    },

    // Admin routes
    {
        path: 'admin',
        canActivate: [roleGuard(['admin'])],
        children: [
            { path: 'dashboard', loadComponent: () => import('./pages/admin/dashboard/admin-dashboard.component').then(m => m.AdminDashboardComponent) },
            { path: 'users', loadComponent: () => import('./pages/admin/users/admin-users.component').then(m => m.AdminUsersComponent) },
            { path: 'approvals', loadComponent: () => import('./pages/admin/approvals/admin-approvals.component').then(m => m.AdminApprovalsComponent) },
            { path: '', redirectTo: 'dashboard', pathMatch: 'full' }
        ]
    },

    { path: '**', redirectTo: '/login' }
];
