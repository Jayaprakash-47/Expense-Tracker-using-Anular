import { Injectable, signal, computed, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { map, Observable, tap } from 'rxjs';
import { Transaction, PropertyType } from '../models/transaction.model';
import { FinancialSummary } from '../models/statistics.model';

@Injectable({
    providedIn: 'root'
})
export class FinanceService {
    private http = inject(HttpClient);
    private apiUrl = 'http://localhost:3000/transactions';

    // Signals for state management
    transactions = signal<Transaction[]>([]);
    selectedProperty = signal<PropertyType>('ALL');
    selectedPeriod = signal<'MONTH' | 'QUARTER' | 'YEAR' | 'ALL'>('ALL');

    // Simplified filtering logic for use by categorized signals
    private filterTransactions(all: Transaction[]): Transaction[] {
        const property = this.selectedProperty();
        const period = this.selectedPeriod();
        const now = new Date();

        let filtered = all.filter(t =>
            property === 'ALL' || t.propertyId === property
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
    }

    filteredTransactions = computed(() => this.filterTransactions(this.transactions()));

    incomes = computed(() => this.filteredTransactions().filter(t => t.type === 'INCOME'));
    expenses = computed(() => this.filteredTransactions().filter(t => t.type === 'EXPENSE'));

    // Computed stats based on current transactions and filters
    financialSummary = computed<FinancialSummary>(() => {
        const filtered = this.filteredTransactions();

        const totalIncome = filtered
            .filter(t => t.type === 'INCOME')
            .reduce((acc, t) => acc + t.amount, 0);

        const totalExpense = filtered
            .filter(t => t.type === 'EXPENSE')
            .reduce((acc, t) => acc + t.amount, 0);

        return {
            totalIncome,
            totalExpense,
            netBalance: totalIncome - totalExpense,
            roi: totalExpense > 0 ? ((totalIncome - totalExpense) / totalExpense) * 100 : 0
        };
    });

    constructor() {
        this.loadTransactions();
    }

    loadTransactions() {
        this.http.get<Transaction[]>(this.apiUrl).subscribe(data => {
            this.transactions.set(data);
        });
    }

    addTransaction(transaction: Omit<Transaction, 'id'>): Observable<Transaction> {
        const newTransaction = { ...transaction, id: crypto.randomUUID() };
        return this.http.post<Transaction>(this.apiUrl, newTransaction).pipe(
            tap(savedTx => {
                this.transactions.update(txs => [...txs, savedTx]);
            })
        );
    }

    updateTransaction(transaction: Transaction): Observable<Transaction> {
        return this.http.put<Transaction>(`${this.apiUrl}/${transaction.id}`, transaction).pipe(
            tap(updatedTx => {
                this.transactions.update(txs => txs.map(t => t.id === updatedTx.id ? updatedTx : t));
            })
        );
    }

    deleteTransaction(id: string): Observable<void> {
        return this.http.delete<void>(`${this.apiUrl}/${id}`).pipe(
            tap(() => {
                this.transactions.update(txs => txs.filter(t => t.id !== id));
            })
        );
    }

    setPropertyFilter(property: PropertyType) {
        this.selectedProperty.set(property);
    }

    setPeriodFilter(period: 'MONTH' | 'QUARTER' | 'YEAR' | 'ALL') {
        this.selectedPeriod.set(period);
    }
}
