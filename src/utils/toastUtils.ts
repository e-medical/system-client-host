import toast from "react-hot-toast";

export const toastSuccess = (message: string) => {
    toast.success(message, {
        duration: 3000,
        position: "bottom-right",
    });
};

export const toastError = (message: string) => {
    toast.error(message, {
        duration: 4000,
        position: "bottom-right",
    });
};
