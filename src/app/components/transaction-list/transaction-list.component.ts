import { Component, inject, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FinanceService } from '../../services/finance.service';
import { Transaction, PropertyType } from '../../models/transaction.model';

@Component({
    selector: 'app-transaction-list',
    standalone: true,
    imports: [CommonModule, RouterModule],
    template: `
    <div class="list-container">
      <h2>Recent Transactions</h2>
      
      <div class="table-responsive">
        <table>
          <thead>
            <tr>
              <th>Date</th>
              <th>Property</th>
              <th>Category</th>
              <th>Description</th>
              <th>Amount</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            <tr *ngFor="let t of filteredTransactions()">
              <td>{{ t.date | date }}</td>
              <td>
                <span class="badge" [class.earthy]="t.propertyId === 'EARTHY ESCAPE'" 
                      [class.millennium]="t.propertyId === 'MILLENNIUM'">
                  {{ t.propertyId }}
                </span>
              </td>
              <td>{{ t.category }}</td>
              <td>{{ t.description }}</td>
              <td [class.income]="t.type === 'INCOME'" [class.expense]="t.type === 'EXPENSE'">
                {{ t.type === 'INCOME' ? '+' : '-' }} {{ t.amount | currency }}
              </td>
              <td class="action-cell">
                <button [routerLink]="['/edit-transaction', t.id]" class="edit-btn">Edit</button>
                <button (click)="deleteTransaction(t.id)" class="delete-btn">Delete</button>
              </td>
            </tr>
            <tr *ngIf="filteredTransactions().length === 0">
              <td colspan="6" class="no-data">No transactions found.</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  `,
    styles: [`
    .list-container {
      margin-top: 2rem;
      background: white;
      border-radius: 12px;
      padding: 1.5rem;
      box-shadow: 0 4px 6px rgba(0,0,0,0.05);
    }
    table {
      width: 100%;
      border-collapse: collapse;
    }
    th, td {
      padding: 1rem;
      text-align: left;
      border-bottom: 1px solid #eee;
    }
    th {
      font-weight: 600;
      color: #666;
    }
    .income { color: #10b981; font-weight: 500; }
    .expense { color: #ef4444; font-weight: 500; }
    .badge {
      padding: 0.25rem 0.5rem;
      border-radius: 4px;
      font-size: 0.75rem;
      font-weight: 600;
      background: #eee;
      color: #666;
    }
    .badge.earthy { background: #dcfce7; color: #166534; }
    .badge.millennium { background: #dbeafe; color: #1e40af; }
    .action-cell {
      display: flex;
      gap: 0.5rem;
    }
    .edit-btn, .delete-btn {
      padding: 0.4rem 0.8rem;
      border-radius: 4px;
      font-size: 0.875rem;
      font-weight: 500;
      cursor: pointer;
      transition: all 0.2s;
    }
    .edit-btn {
      background: #eef2ff;
      color: #4f46e5;
      border: 1px solid #e0e7ff;
    }
    .edit-btn:hover { background: #e0e7ff; }
    .delete-btn {
      background: #fef2f2;
      color: #dc2626;
      border: 1px solid #fee2e2;
    }
    .delete-btn:hover { background: #fee2e2; }
    .no-data { text-align: center; color: #999; padding: 2rem; }
  `]
})
export class TransactionListComponent {
    public financeService: FinanceService = inject(FinanceService);

    // Computed signal to filter transactions based on shared property & period selectors
    filteredTransactions = computed(() => {
        const all: Transaction[] = this.financeService.transactions();
        const selected: PropertyType = this.financeService.selectedProperty();
        const period = this.financeService.selectedPeriod();
        const now = new Date();

        let filtered = all.filter((t: Transaction) =>
            selected === 'ALL' || t.propertyId === selected
        );

        if (period !== 'ALL') {
            filtered = filtered.filter(t => {
                const tDate = new Date(t.date);
                if (period === 'MONTH') {
                    return tDate.getMonth() === now.getMonth() && tDate.getFullYear() === now.getFullYear();
                } else if (period === 'QUARTER') {
                    const currentQuarter = Math.floor(now.getMonth() / 3);
                    const tQuarter = Math.floor(tDate.getMonth() / 3);
                    return tQuarter === currentQuarter && tDate.getFullYear() === now.getFullYear();
                } else if (period === 'YEAR') {
                    return tDate.getFullYear() === now.getFullYear();
                }
                return true;
            });
        }

        return filtered;
    });

    deleteTransaction(id: string) {
        if (confirm('Are you sure?')) {
            this.financeService.deleteTransaction(id).subscribe();
        }
    }
}
