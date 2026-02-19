import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../services/auth.service';

export const authGuard: CanActivateFn = (route, state) => {
    const auth = inject(AuthService);
    const router = inject(Router);
    if (!auth.isLoggedIn()) {
        router.navigate(['/login']);
        return false;
    }
    return true;
};

export const roleGuard = (allowedRoles: string[]): CanActivateFn => (route, state) => {
    const auth = inject(AuthService);
    const router = inject(Router);
    if (!auth.isLoggedIn()) { router.navigate(['/login']); return false; }
    if (!allowedRoles.includes(auth.role!)) { router.navigate(['/unauthorized']); return false; }
    return true;
};

export const guestGuard: CanActivateFn = (route, state) => {
    const auth = inject(AuthService);
    const router = inject(Router);
    if (auth.isLoggedIn()) {
        const role = auth.role;
        if (role === 'model') router.navigate(['/model/dashboard']);
        else if (role === 'agent') router.navigate(['/agent/dashboard']);
        else if (role === 'admin') router.navigate(['/admin/dashboard']);
        return false;
    }
    return true;
};
