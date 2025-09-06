import { useEffect, useState } from "react";
import { AuthService } from "../Services/authService";
import { useNavigate } from "react-router-dom";
import { CircularProgress } from "@mui/material";

export default function VerificationPage() {
    const [loading, setLoading] = useState(true);
    const [hasChecked, setHasChecked] = useState(false);  // ✅ Safety flag
    const navigate = useNavigate();

    useEffect(() => {
        if (hasChecked) return;  // ✅ Prevent double execution

        const verifyUser = () => {
            const user = AuthService.getUser();

            if (user) {
                setLoading(false);
                navigate("/dashboard", { replace: true });
            } else {
                setLoading(false);
                AuthService.logout();
            }

            setHasChecked(true);  // ✅ Mark check as done
        };

        verifyUser();
    }, [navigate, hasChecked]);

    return (
        <div className="flex flex-col items-center justify-center h-screen text-lg font-semibold gap-4">
            {loading && (
                <>
                    <span>Verifying session...</span>
                    <CircularProgress color="primary" />
                </>
            )}
        </div>
    );
}
