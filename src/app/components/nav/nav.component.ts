import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
    selector: 'app-navbar',
    standalone: true,
    imports: [CommonModule, RouterModule],
    template: `
    <nav class="navbar">
      <div class="nav-brand">
        <span class="logo">💰</span>
        <h1>ExpenseTracker</h1>
      </div>
      <div class="nav-links">
        <a routerLink="/dashboard" routerLinkActive="active">Dashboard</a>
        <a routerLink="/add-transaction" class="add-btn">+ Add Transaction</a>
      </div>
    </nav>
  `,
    styles: [`
    .navbar {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 1rem 2rem;
      background: white;
      box-shadow: 0 2px 4px rgba(0,0,0,0.05);
      position: sticky;
      top: 0;
      z-index: 1000;
    }
    .nav-brand {
      display: flex;
      align-items: center;
      gap: 0.75rem;
    }
    .nav-brand h1 {
      font-size: 1.25rem;
      margin: 0;
      color: var(--text-dark);
      font-weight: 700;
    }
    .logo { font-size: 1.5rem; }
    .nav-links {
      display: flex;
      gap: 1.5rem;
      align-items: center;
    }
    .nav-links a {
      text-decoration: none;
      color: var(--text-muted);
      font-weight: 500;
      transition: color 0.2s;
    }
    .nav-links a.active {
      color: var(--primary-color);
    }
    .add-btn {
      background: var(--primary-color);
      color: white !important;
      padding: 0.5rem 1rem;
      border-radius: 8px;
    }
    .add-btn:hover {
      opacity: 0.9;
    }
  `]
})
export class NavbarComponent { }
