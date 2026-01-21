import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FinanceService } from '../../services/finance.service';

@Component({
    selector: 'app-period-filter',
    standalone: true,
    imports: [CommonModule],
    template: `
    <div class="period-filter">
      <button 
        *ngFor="let p of periods" 
        (click)="financeService.setPeriodFilter(p.value)"
        [class.active]="financeService.selectedPeriod() === p.value">
        {{ p.label }}
      </button>
    </div>
  `,
    styles: [`
    .period-filter {
      display: flex;
      gap: 0.5rem;
      background: #eee;
      padding: 0.25rem;
      border-radius: 8px;
    }
    button {
      border: none;
      background: transparent;
      padding: 0.4rem 1rem;
      border-radius: 6px;
      cursor: pointer;
      font-weight: 500;
      color: #666;
      transition: all 0.2s;
    }
    button.active {
      background: white;
      color: #3b82f6;
      box-shadow: 0 2px 4px rgba(0,0,0,0.1);
    }
  `]
})
export class PeriodFilterComponent {
    public financeService: FinanceService = inject(FinanceService);

    periods: { label: string, value: 'MONTH' | 'QUARTER' | 'YEAR' | 'ALL' }[] = [
        { label: 'All Time', value: 'ALL' },
        { label: 'Monthly', value: 'MONTH' },
        { label: 'Quarterly', value: 'QUARTER' },
        { label: 'Yearly', value: 'YEAR' }
    ];
}
