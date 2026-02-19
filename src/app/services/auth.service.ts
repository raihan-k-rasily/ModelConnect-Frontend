import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable, tap } from 'rxjs';

export interface User {
    _id: string;
    name: string;
    email: string;
    role: 'model' | 'agent' | 'admin';
    token: string;
}

@Injectable({ providedIn: 'root' })
export class AuthService {
    private apiUrl = 'http://localhost:3000/api/auth';
    private currentUserSubject = new BehaviorSubject<User | null>(this.getUserFromStorage());
    currentUser$ = this.currentUserSubject.asObservable();

    constructor(private http: HttpClient) { }

    private getUserFromStorage(): User | null {
        const data = localStorage.getItem('mc_user');
        return data ? JSON.parse(data) : null;
    }

    register(payload: { name: string; email: string; password: string; role: string }): Observable<User> {
        return this.http.post<User>(`${this.apiUrl}/register`, payload).pipe(
            tap(user => this.setUser(user))
        );
    }

    login(payload: { email: string; password: string }): Observable<User> {
        return this.http.post<User>(`${this.apiUrl}/login`, payload).pipe(
            tap(user => this.setUser(user))
        );
    }

    logout() {
        localStorage.removeItem('mc_user');
        this.currentUserSubject.next(null);
    }

    private setUser(user: User) {
        localStorage.setItem('mc_user', JSON.stringify(user));
        this.currentUserSubject.next(user);
    }

    get currentUser(): User | null {
        return this.currentUserSubject.value;
    }

    get token(): string | null {
        return this.currentUser?.token ?? null;
    }

    get role(): string | null {
        return this.currentUser?.role ?? null;
    }

    isLoggedIn(): boolean {
        return !!this.currentUser;
    }
}
