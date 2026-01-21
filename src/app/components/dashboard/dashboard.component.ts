import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FinanceService } from '../../services/finance.service';
import { PropertySelectorComponent } from '../property-selector/property-selector.component';
import { PeriodFilterComponent } from '../period-filter/period-filter.component';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, RouterModule, PropertySelectorComponent, PeriodFilterComponent],
  template: `
    <div class="dashboard-container">
      <header class="dashboard-header">
        <div>
          <h1>Financial Dashboard</h1>
          <app-period-filter></app-period-filter>
        </div>
        <app-property-selector></app-property-selector>
      </header>

      <div class="stats-grid">
        <!-- Income Card -->
        <div class="stat-card income">
          <h3>Total Income</h3>
          <p class="amount">{{ stats().totalIncome | currency }}</p>
        </div>

        <!-- Expense Card -->
        <div class="stat-card expense">
          <h3>Total Expenses</h3>
          <p class="amount">{{ stats().totalExpense | currency }}</p>
        </div>

        <!-- Balance Card -->
        <div class="stat-card balance" [class.negative]="stats().netBalance < 0">
          <h3>Net Balance</h3>
          <p class="amount">{{ stats().netBalance | currency }}</p>
        </div>

        <!-- ROI Card -->
        <div class="stat-card roi">
          <h3>ROI</h3>
          <p class="amount">{{ stats().roi | number:'1.1-2' }}%</p>
        </div>
      </div>

      <div class="transaction-breakdown">
        <!-- Income List -->
        <div class="breakdown-column incomes">
          <div class="column-header income-theme">
            <h2>Income Details</h2>
            <span class="count">{{ incomes().length }} items</span>
          </div>
          <div class="mini-list">
            <div *ngFor="let item of incomes()" class="summary-item">
              <div class="item-info">
                <span class="category">{{ item.category }}</span>
                <span class="date">{{ item.date | date:'shortDate' }}</span>
              </div>
              <div class="item-actions-wrapper">
                <span class="item-amount">{{ item.amount | currency }}</span>
                <div class="row-actions">
                  <button [routerLink]="['/edit-transaction', item.id]" class="icon-btn edit" title="Edit">
                    ✎
                  </button>
                  <button (click)="deleteTransaction(item.id)" class="icon-btn delete" title="Delete">
                    🗑
                  </button>
                </div>
              </div>
            </div>
            <div *ngIf="incomes().length === 0" class="empty-state">No income records.</div>
          </div>
        </div>

        <!-- Expense List -->
        <div class="breakdown-column expenses">
          <div class="column-header expense-theme">
            <h2>Expense Details</h2>
            <span class="count">{{ expenses().length }} items</span>
          </div>
          <div class="mini-list">
            <div *ngFor="let item of expenses()" class="summary-item">
              <div class="item-info">
                <span class="category">{{ item.category }}</span>
                <span class="date">{{ item.date | date:'shortDate' }}</span>
              </div>
              <div class="item-actions-wrapper">
                <span class="item-amount text-expense">{{ item.amount | currency }}</span>
                <div class="row-actions">
                  <button [routerLink]="['/edit-transaction', item.id]" class="icon-btn edit" title="Edit">
                    ✎
                  </button>
                  <button (click)="deleteTransaction(item.id)" class="icon-btn delete" title="Delete">
                    🗑
                  </button>
                </div>
              </div>
            </div>
            <div *ngIf="expenses().length === 0" class="empty-state">No expense records.</div>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .dashboard-container {
      padding: 2rem;
      max-width: 1200px;
      margin: 0 auto;
    }
    .dashboard-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 2rem;
    }
    .stats-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
      gap: 1.5rem;
      margin-bottom: 3rem;
    }
    .stat-card {
      padding: 1.5rem;
      border-radius: 12px;
      background: white;
      box-shadow: 0 4px 6px rgba(0,0,0,0.05);
      border: 1px solid #eee;
    }
    .stat-card h3 {
      margin: 0 0 0.5rem 0;
      color: #666;
      font-size: 0.9rem;
      text-transform: uppercase;
      letter-spacing: 0.5px;
    }
    .stat-card .amount {
      margin: 0;
      font-size: 1.8rem;
      font-weight: 700;
      color: #333;
    }
    .income .amount { color: #10b981; }
    .expense .amount { color: #ef4444; }
    .balance.negative .amount { color: #ef4444; }
    .roi .amount { color: #3b82f6; }

    .transaction-breakdown {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 2rem;
    }
    .breakdown-column {
      background: white;
      border-radius: 12px;
      box-shadow: 0 4px 12px rgba(0,0,0,0.05);
      overflow: hidden;
      border: 1px solid #eee;
    }
    .column-header {
      padding: 1rem 1.5rem;
      display: flex;
      justify-content: space-between;
      align-items: center;
      border-bottom: 1px solid #eee;
    }
    .column-header h2 {
      margin: 0;
      font-size: 1.1rem;
      color: #333;
    }
    .count {
      font-size: 0.8rem;
      background: #f3f4f6;
      padding: 0.25rem 0.6rem;
      border-radius: 20px;
      color: #666;
    }
    .income-theme { border-top: 4px solid #10b981; }
    .expense-theme { border-top: 4px solid #ef4444; }
    
    .mini-list {
      max-height: 400px;
      overflow-y: auto;
    }
    .summary-item {
      padding: 1rem 1.5rem;
      display: flex;
      justify-content: space-between;
      align-items: center;
      border-bottom: 1px solid #f9fafb;
    }
    .summary-item:last-child { border-bottom: none; }
    .item-info { display: flex; flex-direction: column; gap: 0.25rem; }
    .category { font-weight: 600; color: #374151; font-size: 0.95rem; }
    .date { font-size: 0.8rem; color: #9ca3af; }
    
    .item-actions-wrapper {
      display: flex;
      align-items: center;
      gap: 1.5rem;
    }
    .item-amount { font-weight: 700; color: #10b981; font-size: 1.1rem; }
    .text-expense { color: #ef4444; }
    
    .row-actions {
      display: flex;
      gap: 0.5rem;
      opacity: 0;
      transition: opacity 0.2s;
    }
    .summary-item:hover .row-actions {
      opacity: 1;
    }
    .icon-btn {
      border: none;
      background: #f3f4f6;
      width: 32px;
      height: 32px;
      border-radius: 6px;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 1rem;
      transition: all 0.2s;
    }
    .icon-btn.edit:hover { background: #e0e7ff; color: #4f46e5; }
    .icon-btn.delete:hover { background: #fee2e2; color: #dc2626; }

    .empty-state { padding: 3rem; text-align: center; color: #9ca3af; font-size: 0.9rem; }
  `]
})
export class DashboardComponent {
  public financeService: FinanceService = inject(FinanceService);
  public stats = this.financeService.financialSummary;
  public incomes = this.financeService.incomes;
  public expenses = this.financeService.expenses;

  deleteTransaction(id: string) {
    if (confirm('Are you sure you want to delete this transaction?')) {
      this.financeService.deleteTransaction(id).subscribe();
    }
  }
}
