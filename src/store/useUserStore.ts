import { create } from "zustand";
import { HostService } from "../Services/HostService";
import Cookies from "js-cookie";

interface User {
    firstName?: string;
    lastName?: string;
    userEmail?: string;
    avatarUrl?: string;
    id?: string;
}

interface UserStore {
    user: User;
    fetchUser: () => Promise<void>;
    setUser: (user: User) => void;
}

export const useUserStore = create<UserStore>((set) => ({
    user: {},
    setUser: (user) => set({ user }),
    fetchUser: async () => {
        try {
            const userDataCookie = Cookies.get("userData");
            if (!userDataCookie) return;

            const parsedUser = JSON.parse(userDataCookie);
            const response = await HostService.getHostById(parsedUser.id);
            set({ user: response.data });
        } catch (error) {
            console.error("Error fetching user data:", error);
        }
    },
}));
