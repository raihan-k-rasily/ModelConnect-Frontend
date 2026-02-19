import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

const BASE = 'http://localhost:3000/api';

@Injectable({ providedIn: 'root' })
export class ApiService {
    constructor(private http: HttpClient) { }

    // Profile
    getMyModelProfile() { return this.http.get(`${BASE}/profile/model/me`); }
    upsertModelProfile(data: any) { return this.http.post(`${BASE}/profile/model`, data); }
    uploadPortfolio(formData: FormData) { return this.http.post(`${BASE}/profile/model/portfolio`, formData); }
    deletePortfolioImage(imageUrl: string) { return this.http.delete(`${BASE}/profile/model/portfolio`, { body: { imageUrl } }); }
    getModelProfileById(userId: string) { return this.http.get(`${BASE}/profile/model/${userId}`); }
    getMyAgentProfile() { return this.http.get(`${BASE}/profile/agent/me`); }
    upsertAgentProfile(data: any) { return this.http.post(`${BASE}/profile/agent`, data); }

    // Search
    searchModels(params: any): Observable<any> { return this.http.get(`${BASE}/search/models`, { params }); }

    // Favorites
    getMyFavorites() { return this.http.get(`${BASE}/favorites`); }
    getAgentsWhoShortlisted() { return this.http.get(`${BASE}/favorites/agents-interested`); }
    addFavorite(modelId: string) { return this.http.post(`${BASE}/favorites/${modelId}`, {}); }
    removeFavorite(modelId: string) { return this.http.delete(`${BASE}/favorites/${modelId}`); }

    // Messages
    getInbox() { return this.http.get(`${BASE}/messages/inbox`); }
    getConversation(userId: string) { return this.http.get(`${BASE}/messages/${userId}`); }
    sendMessage(receiverId: string, content: string) { return this.http.post(`${BASE}/messages`, { receiverId, content }); }

    // Notifications
    getNotifications() { return this.http.get(`${BASE}/notifications`); }
    markAllRead() { return this.http.put(`${BASE}/notifications/read-all`, {}); }

    // Admin
    getAdminStats() { return this.http.get(`${BASE}/admin/stats`); }
    getAllUsers(params?: any) { return this.http.get(`${BASE}/admin/users`, { params }); }
    getPendingProfiles() { return this.http.get(`${BASE}/admin/pending`); }
    reviewProfile(profileId: string, approved: boolean) { return this.http.put(`${BASE}/admin/profile/${profileId}/approval`, { approved }); }
    deleteUser(userId: string) { return this.http.delete(`${BASE}/admin/users/${userId}`); }
}
