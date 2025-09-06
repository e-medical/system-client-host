import axiosInstance from "../utils/axiosInstance.ts";
import type {ClientType} from "../components/ClientDetailsModal.tsx";


export const ClientManageService = {
    async getSubscriptionUsers(page = 1, limit = 5, search = "") {
        const params = new URLSearchParams({
            page: page.toString(),
            limit: limit.toString(),
        });
        if (search) {
            params.append("search", search);
        }
        const response = await axiosInstance.get(`users/subscribed-users?${params.toString()}`);
        return response.data;
    },
    async deleteSubscriptionUser(userId: string) {
        const response = await axiosInstance.delete(`users/subscribed-users/${userId}`);
        return response.data;
    },
    async updateSubscriptionUser(userId: string, clientData: {
        date: string;
        address: string;
        package: string;
        accountType?: string;
        paymentSlip?: string;
        nextBilling: string;
        paymentType?: string;
        features: { price: number; name: string; active: boolean }[];
        billingHistory: { startDate: string; endDate: string; totalPrice: number; paymentSlip: string }[];
        activeStatus?: boolean;
        billingType?: string;
        price: string;
        contact: string;
        name: string;
        id: string;
        email: string
    }) {
        const response = await axiosInstance.put(`/users/subscribed-users/${userId}`, clientData);
        return response.data;
    },
    // async manageAddOnRequest(data:any) {
    //     const response = await axiosInstance.post("subscriptions/manage-addon");
    //     return response.data;
    // },
};
