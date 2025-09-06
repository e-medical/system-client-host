import axiosInstance from "../utils/axiosInstance.ts";

export const SubscriptionService = {
    async listUsersWithPendingSubscriptions() {
        const response = await axiosInstance.get("/subscriptions/pending-users");
        return response.data;
    },

    verifyHospitalAccount(data: {
        subscriptionId: string;
        hospitalId: string;
        approve: boolean;
    }) {
        return axiosInstance.post("/subscriptions/approve", data);
    },

};
