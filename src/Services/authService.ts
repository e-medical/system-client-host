import Cookies from "js-cookie";

const VITE_AUTH_URL = import.meta.env.VITE_AUTH_URL;

export const AuthService = {
    getUser() {
        const token = Cookies.get('authToken');
        const userData = Cookies.get('userData');

        if (token && userData) {
            try {
                return JSON.parse(userData);
            } catch (error) {
                console.error("Failed to parse user data", error);
                return null;
            }
        }
        return null;
    },

    isAuthenticated() {
        return !!Cookies.get('authToken') && !!Cookies.get('userData');
    },

    logout(shouldRedirect: boolean = true) {   // ✅ Optional redirect (default: true)
        Cookies.remove('authToken');
        Cookies.remove('userData');
        Cookies.set("currentApp", "SUPER_ADMIN");

        if (shouldRedirect) {
            window.location.href = VITE_AUTH_URL;
        }
    }
};
