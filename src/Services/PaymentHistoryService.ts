// services/PaymentHistoryService.ts
import axiosInstance from "../utils/axiosInstance";

export const PaymentHistoryService = {
    async getUserPaymentHistory(userId: string) {
        const response = await axiosInstance.get(`/subscriptions/user-payment-history/${userId}`);
        return response.data?.data || [];
    },
};
