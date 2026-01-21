import { Component, inject, OnInit, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, ActivatedRoute } from '@angular/router';
import { FinanceService } from '../../services/finance.service';
import { Transaction, PropertyType, TransactionType } from '../../models/transaction.model';

@Component({
  selector: 'app-transaction-form',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="form-container">
      <h2>{{ isEditMode ? 'Edit' : 'Add New' }} Transaction</h2>
      <form (submit)="$event.preventDefault(); onSubmit()">
        
        <!-- Property Selection -->
        <div class="form-group">
          <label>Property</label>
          <select [value]="propertyId()" (change)="propertyId.set($any($event.target).value)" required>
            <option value="EARTHY ESCAPE">Earthy Escape</option>
            <option value="MILLENNIUM">Millennium Farm</option>
          </select>
        </div>

        <!-- Type -->
        <div class="form-group">
          <label>Type</label>
          <div class="radio-group">
            <label>
              <input type="radio" 
                     [checked]="type() === 'INCOME'" 
                     (change)="type.set('INCOME')" 
                     name="type"> Income
            </label>
            <label>
              <input type="radio" 
                     [checked]="type() === 'EXPENSE'" 
                     (change)="type.set('EXPENSE')" 
                     name="type"> Expense
            </label>
          </div>
        </div>

        <!-- Date -->
        <div class="form-group">
          <label>Date</label>
          <input type="date" [value]="date()" (input)="date.set($any($event.target).value)" required>
        </div>

        <!-- Category -->
        <div class="form-group">
          <label>Category</label>
          <input type="text" 
                 [value]="category()" 
                 (input)="category.set($any($event.target).value)" 
                 placeholder="e.g. Maintenance, Booking" required>
        </div>

        <!-- Amount -->
        <div class="form-group">
          <label>Amount</label>
          <input type="number" 
                 [value]="amount()" 
                 (input)="amount.set($any($event.target).valueAsNumber)" 
                 required min="0.01" step="any">
        </div>

        <!-- Description -->
        <div class="form-group">
          <label>Description (Optional)</label>
          <input type="text" [value]="description()" (input)="description.set($any($event.target).value)">
        </div>

        <div class="actions">
          <button type="button" (click)="onCancel()" class="btn-cancel">Cancel</button>
          <button type="submit" [disabled]="!isFormValid()" class="btn-submit">
            {{ isEditMode ? 'Update' : 'Save' }} Transaction
          </button>
        </div>
      </form>
    </div>
  `,
  styles: [`
    .form-container {
      max-width: 500px;
      margin: 2rem auto;
      padding: 2rem;
      background: white;
      border-radius: 12px;
      box-shadow: 0 4px 12px rgba(0,0,0,0.08);
    }
    .form-group {
      margin-bottom: 1rem;
    }
    label {
      display: block;
      margin-bottom: 0.5rem;
      font-weight: 500;
      color: #555;
    }
    input[type="text"], input[type="number"], input[type="date"], select {
      width: 100%;
      padding: 0.75rem;
      border: 1px solid #ddd;
      border-radius: 6px;
      font-size: 1rem;
    }
    .radio-group {
      display: flex;
      gap: 1.5rem;
    }
    .actions {
      display: flex;
      justify-content: flex-end;
      gap: 1rem;
      margin-top: 2rem;
    }
    button {
      padding: 0.75rem 1.5rem;
      border-radius: 6px;
      border: none;
      font-weight: 600;
      cursor: pointer;
    }
    .btn-cancel { background: #f3f4f6; color: #4b5563; }
    .btn-submit { background: #3b82f6; color: white; }
    .btn-submit:disabled { background: #93c5fd; cursor: not-allowed; }
  `]
})
export class TransactionFormComponent implements OnInit {
  private financeService: FinanceService = inject(FinanceService);
  private router: Router = inject(Router);
  private route: ActivatedRoute = inject(ActivatedRoute);

  isEditMode = false;
  editId: string | null = null;

  // Signal-based form state
  propertyId = signal<PropertyType>('EARTHY ESCAPE');
  type = signal<TransactionType>('EXPENSE');
  date = signal<string>(new Date().toISOString().split('T')[0]);
  category = signal<string>('');
  amount = signal<number | null>(null);
  description = signal<string>('');

  // Computed validation
  isFormValid = computed(() => {
    return !!(this.propertyId() &&
      this.type() &&
      this.date() &&
      this.category().trim() &&
      (this.amount() !== null && this.amount()! > 0));
  });

  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.isEditMode = true;
      this.editId = id;
      const existing = this.financeService.transactions().find(t => t.id === id);
      if (existing) {
        this.propertyId.set(existing.propertyId);
        this.type.set(existing.type);
        this.date.set(existing.date);
        this.category.set(existing.category);
        this.amount.set(existing.amount);
        this.description.set(existing.description || '');
      }
    }
  }

  onSubmit() {
    if (!this.isFormValid()) return;

    const transactionData: any = {
      propertyId: this.propertyId(),
      type: this.type(),
      date: this.date(),
      category: this.category().trim(),
      amount: this.amount()!,
      description: this.description().trim()
    };

    if (this.isEditMode && this.editId) {
      transactionData.id = this.editId;
      this.financeService.updateTransaction(transactionData).subscribe(() => {
        this.router.navigate(['/dashboard']);
      });
    } else {
      this.financeService.addTransaction(transactionData).subscribe(() => {
        this.router.navigate(['/dashboard']);
      });
    }
  }

  onCancel() {
    this.router.navigate(['/dashboard']);
  }
}
