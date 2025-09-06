import axiosInstance from "../utils/axiosInstance";

export const PlanServices = {
    async getAllPlans() {
        const response = await axiosInstance.get("/plans");
        return response.data.data;
    },

    async createPlan(planData: any) {
        const response = await axiosInstance.post("/plans/create", planData);
        return response.data.data;
    },

    async updatePlan(id: string, planData: any) {
        const response = await axiosInstance.put(`/plans/${id}`, planData);
        return response.data.data;
    },

    async deletePlan(id: string) {
        const response = await axiosInstance.delete(`/plans/${id}`);
        return response.data;
    },
};
