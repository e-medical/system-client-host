import axiosInstance from "../utils/axiosInstance.ts";  // Adjust path if different


export const faqService = {
    async getAllFAQs() {
        const response = await axiosInstance.get("/faqs");
        return response.data;
    },
    async createFAQ(data:any) {
        const response = await axiosInstance.post("/faqs/create",data);
        return response.data;
    },
    async toggleFAQStatus(id: string | undefined) {
        const response = await axiosInstance.patch(`/faqs/toggle-status/${id}`);
        return response.data;
    },
    async deleteFAQ(id: string) {
        const response = await axiosInstance.delete(`/faqs/${id}`);
        return response.data;
    },
    async updateFAQ(id: string, data: any) {
        const response = await axiosInstance.put(`/faqs/${id}`, data);
        return response.data;
    }
}
