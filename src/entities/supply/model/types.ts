export interface Supply {
    id: string;
    number: string;
    date: string;
    time: string;
    organization: string;
    counterparty: string;
    supplyNumber: string;
    quantity: number;
    status: 'accepted' | 'not_reserved';
    receiptDate: string;
    receiptTime: string;
    deliveryTime: string;
    sum: string;
    comment: string;
}