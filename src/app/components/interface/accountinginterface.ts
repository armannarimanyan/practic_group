

export interface AccountingInterface {
    name: string,
    female: string,
    age: number,
    invoiceTypeId:number,
    transactionType: TransactionType,
    partnerId: number,
    amount: number,
    note: string,
    for_date: string
    type?: 'invoiceType' | 'invoice'; 
}

export enum TransactionType {
    INCOME = 'INCOME',
    OUTCOME = 'OUTCOME'
}


