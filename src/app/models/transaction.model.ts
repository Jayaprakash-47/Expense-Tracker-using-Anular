export type PropertyType = 'EARTHY ESCAPE' | 'MILLENNIUM' | 'ALL';
export type TransactionType = 'EXPENSE' | 'INCOME';

export interface Transaction {
    id: string;
    propertyId: PropertyType;
    type: TransactionType;
    amount: number;
    category: string;
    description: string;
    date: string;
}
