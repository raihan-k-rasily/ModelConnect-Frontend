import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormControl } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { ApiService } from '../../../services/api.service';
import { AuthService } from '../../../services/auth.service';
import { SidebarComponent } from '../../../components/sidebar/sidebar.component';

@Component({
  selector: 'app-messages',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, SidebarComponent],
  template: `
    <div class="dashboard-layout">
      <app-sidebar [navItems]="navItems" />
      <main class="main-content chat-layout">
        <!-- Inbox -->
        <div class="inbox-panel">
          <div class="inbox-header"><h3>Messages</h3></div>
          <div *ngIf="inbox.length === 0" class="empty-inbox">No conversations yet</div>
          <div class="thread" *ngFor="let t of inbox"
               [class.active]="activeThread?._id === t._id"
               (click)="openThread(t)">
            <div class="thread-avatar">{{ partnerName(t)?.[0] }}</div>
            <div class="thread-body">
              <div class="thread-name">{{ partnerName(t) }}</div>
              <div class="thread-preview">{{ t.content | slice:0:40 }}...</div>
            </div>
            <div class="thread-time">{{ t.createdAt | date:'shortTime' }}</div>
          </div>
        </div>

        <!-- Conversation -->
        <div class="chat-panel" *ngIf="activeThread; else noThread">
          <div class="chat-header">
            <div class="chat-avatar">{{ partnerName(activeThread)?.[0] }}</div>
            <div class="chat-name">{{ partnerName(activeThread) }}</div>
          </div>
          <div class="messages-area" #msgArea>
            <div *ngFor="let msg of messages" [class.mine]="msg.sender._id === myId" class="msg-bubble">
              <div class="bubble-text">{{ msg.content }}</div>
              <div class="bubble-time">{{ msg.createdAt | date:'shortTime' }}</div>
            </div>
          </div>
          <div class="compose-bar">
            <input class="mc-input" [formControl]="msgInput" placeholder="Type a message..." (keyup.enter)="send()">
            <button class="btn-primary" (click)="send()">Send</button>
          </div>
        </div>
        <ng-template #noThread>
          <div class="no-thread"><p>Select a conversation to start chatting</p></div>
        </ng-template>
      </main>
    </div>
  `,
  styles: [`
    .main-content { flex: 1; overflow: hidden; display: flex; }
    .chat-layout { display: flex; height: 100vh; }
    .inbox-panel { width: 300px; background: var(--bg-secondary); border-right: 1px solid var(--border); display: flex; flex-direction: column; }
    .inbox-header { padding: 1.25rem 1rem; border-bottom: 1px solid var(--border); }
    .inbox-header h3 { font-size: 1rem; font-weight: 700; }
    .empty-inbox { padding: 2rem; color: var(--text-secondary); text-align: center; font-size: 0.9rem; }
    .thread { display: flex; align-items: center; gap: 0.75rem; padding: 1rem; cursor: pointer; border-bottom: 1px solid rgba(255,255,255,0.04); transition: all 0.2s; }
    .thread:hover, .thread.active { background: rgba(168,85,247,0.1); }
    .thread-avatar { width: 40px; height: 40px; border-radius: 50%; background: linear-gradient(135deg, var(--accent-dark), var(--accent)); display: grid; place-items: center; font-weight: 700; flex-shrink: 0; }
    .thread-body { flex: 1; min-width: 0; }
    .thread-name { font-weight: 600; font-size: 0.9rem; }
    .thread-preview { font-size: 0.75rem; color: var(--text-secondary); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
    .thread-time { font-size: 0.7rem; color: var(--text-secondary); }
    .chat-panel { flex: 1; display: flex; flex-direction: column; }
    .chat-header { display: flex; align-items: center; gap: 0.75rem; padding: 1rem 1.25rem; border-bottom: 1px solid var(--border); background: var(--bg-secondary); }
    .chat-avatar { width: 36px; height: 36px; border-radius: 50%; background: linear-gradient(135deg, var(--accent-dark), var(--accent)); display: grid; place-items: center; font-weight: 700; }
    .chat-name { font-weight: 700; }
    .messages-area { flex: 1; overflow-y: auto; padding: 1.5rem; display: flex; flex-direction: column; gap: 0.75rem; }
    .msg-bubble { display: flex; flex-direction: column; max-width: 60%; }
    .msg-bubble.mine { align-self: flex-end; align-items: flex-end; }
    .bubble-text { background: var(--bg-card); border: 1px solid var(--border); border-radius: 16px; padding: 0.65rem 1rem; font-size: 0.9rem; }
    .mine .bubble-text { background: linear-gradient(135deg, var(--accent-dark), var(--accent)); border: none; color: white; }
    .bubble-time { font-size: 0.7rem; color: var(--text-secondary); margin-top: 0.2rem; }
    .compose-bar { display: flex; gap: 0.75rem; padding: 1rem 1.25rem; border-top: 1px solid var(--border); background: var(--bg-secondary); }
    .compose-bar .mc-input { flex: 1; }
    .no-thread { flex: 1; display: grid; place-items: center; color: var(--text-secondary); }
  `]
})
export class MessagesComponent implements OnInit {
  inbox: any[] = [];
  messages: any[] = [];
  activeThread: any = null;
  msgInput = new FormControl('');
  myId = '';

  navItems: any[] = [];

  constructor(private api: ApiService, private auth: AuthService) { }

  ngOnInit() {
    this.myId = this.auth.currentUser?._id ?? '';
    const role = this.auth.role;
    if (role === 'model') {
      this.navItems = [
        { label: 'Dashboard', route: '/model/dashboard', icon: '🏠' },
        { label: 'My Profile', route: '/model/profile', icon: '👤' },
        { label: 'Portfolio', route: '/model/portfolio', icon: '📸' },
        { label: 'Agents Interested', route: '/model/agents', icon: '🏢' },
        { label: 'Messages', route: '/model/messages', icon: '💬' },
        { label: 'Notifications', route: '/model/notifications', icon: '🔔' },
      ];
    } else {
      this.navItems = [
        { label: 'Dashboard', route: '/agent/dashboard', icon: '🏠' },
        { label: 'Search Models', route: '/agent/search', icon: '🔍' },
        { label: 'Shortlist', route: '/agent/shortlist', icon: '⭐' },
        { label: 'Agency Profile', route: '/agent/profile', icon: '🏢' },
        { label: 'Messages', route: '/agent/messages', icon: '💬' },
        { label: 'Notifications', route: '/agent/notifications', icon: '🔔' },
      ];
    }
    this.api.getInbox().subscribe((d: any) => this.inbox = d);
  }

  partnerName(t: any) {
    return t.sender?._id === this.myId ? t.receiver?.name : t.sender?.name;
  }

  partnerId(t: any) {
    return t.sender?._id === this.myId ? t.receiver?._id : t.sender?._id;
  }

  openThread(t: any) {
    this.activeThread = t;
    this.api.getConversation(this.partnerId(t)).subscribe((msgs: any) => this.messages = msgs);
  }

  send() {
    const content = (this.msgInput.value ?? '').trim();
    if (!content || !this.activeThread) return;
    this.api.sendMessage(this.partnerId(this.activeThread), content).subscribe((msg: any) => {
      this.messages.push(msg);
      this.msgInput.reset();
    });
  }
}
