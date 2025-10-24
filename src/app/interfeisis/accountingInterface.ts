

export interface AccountingInterface {
    invoiceTypeId:number,
    transactionType: string  
    partnerId: number,
    amount: number,
    note: string,
    for_date: string,
}

export enum TransactionTyprInterfeis{
    INCOME ='INCOME',
    OUTCOME = 'OUTCOME'
}