import axiosInstance from "../utils/axiosInstance.ts";

export const HostService = {
    async getAllHosts(page = 1, size = 10) {
        const response = await axiosInstance.get(`/hosts?page=${page}&size=${size}`);
        return response.data;
    },

    async createHosts(data: any) {
        const response = await axiosInstance.post("/hosts/", data);
        return response.data;
    },

    async updateHost(id: string, data: any) {
        const response = await axiosInstance.put(`/hosts/${id}`, data);
        return response.data;
    },
    async deleteHost(id:string,data:any){
        const response = await  axiosInstance.delete(`/hosts/${id}`,data);
        return response.data;
    },
    async toggleHostStatus(id: string, activeStatus: boolean) {
        const response = await axiosInstance.patch(`/hosts/status/${id}`, {
            activeStatus: activeStatus,
        });
        return response.data;
    },
    async getHostById(id: string): Promise<any> {
        const response = await axiosInstance.get(`/hosts/${id}`);
        return response.data; // Make sure backend returns { data: { ...userData } }
    },
    async getHostDashboardStats() {
        const response = await axiosInstance.get("/hosts/dashboard-stats");
        // API returns: { success, message, data: { activeUserCount, inactiveUserCount, totalRevenue } }
        return response.data.data; // Return the nested data object
    },
    async getRevenueAnalytics() {
        const response = await axiosInstance.get("/subscriptions/revenue-analytics");
        return response.data.data; // expected: { _id, totalRevenue }
    },
};
