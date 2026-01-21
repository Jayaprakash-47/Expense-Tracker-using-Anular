import { Routes } from '@angular/router';
import { DashboardComponent } from './components/dashboard/dashboard.component';
import { TransactionFormComponent } from './components/transaction-form/transaction-form.component';

export const routes: Routes = [
    { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
    { path: 'dashboard', component: DashboardComponent },
    { path: 'add-transaction', component: TransactionFormComponent },
    { path: 'edit-transaction/:id', component: TransactionFormComponent },
    { path: '**', redirectTo: 'dashboard' }
];
