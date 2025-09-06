// src/types/client.ts

export interface ClientType {
    id: string;
    name: string;
    email: string;
    address: string;
    contact: string;
    package: string;
    price: number;
    date: string;
    nextBilling: string;
    accountType?: string;
    billingType?: string;
    paymentType?: string;
    paymentSlip?: string;
    activeStatus?: boolean;
    features: {
        price: number;
        name: string;
        active: boolean;
    }[];
    billingHistory: {
        startDate: string;
        endDate: string;
        totalPrice: number;
        paymentSlip: string;
    }[];
}
