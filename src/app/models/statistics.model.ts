export interface FinancialSummary {
    totalIncome: number;
    totalExpense: number;
    netBalance: number;
    roi: number;
}

export interface Statistics {
    propertyStats: {
        propertyId: string;
        income: number;
        expense: number;
        balance: number;
    }[];
}

