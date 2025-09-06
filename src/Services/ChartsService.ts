import axiosInstance from "../utils/axiosInstance.ts";

export const ChartsService = {
    async getRevenueAnalytics(){
        const response = await axiosInstance.get("/subscriptions/revenue-analytics");
        return response.data.data;
    }
}
