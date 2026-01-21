import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FinanceService } from '../../services/finance.service';
import { PropertyType } from '../../models/transaction.model';

@Component({
    selector: 'app-property-selector',
    standalone: true,
    imports: [CommonModule],
    template: `
    <div class="selector-container">
      <label for="property-select">Select Property:</label>
      <select 
        id="property-select" 
        [value]="financeService.selectedProperty()" 
        (change)="onPropertyChange($any($event.target).value)"
        class="selector-input">
        <option value="ALL">All Properties</option>
        <option value="EARTHY ESCAPE">Earthy Escape</option>
        <option value="MILLENNIUM">Millennium Farm</option>
      </select>
    </div>
  `,
    styles: [`
    .selector-container {
      display: flex;
      align-items: center;
      gap: 1rem;
    }
    label {
      font-weight: 500;
      color: #666;
    }
    .selector-input {
      padding: 0.5rem 1rem;
      border-radius: 8px;
      border: 1px solid #ddd;
      background: white;
      font-size: 0.9rem;
      cursor: pointer;
    }
  `]
})
export class PropertySelectorComponent {
    public financeService: FinanceService = inject(FinanceService);

    onPropertyChange(property: PropertyType) {
        this.financeService.setPropertyFilter(property);
    }
}
