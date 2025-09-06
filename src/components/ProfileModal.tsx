import React from "react";
import { useNavigate } from "react-router-dom";
import { AuthService } from "../Services/authService";
import { useUserStore } from "../store/useUserStore"; // Zustand store

interface ProfileModalProps {
    isOpen: boolean;
    onClose: () => void;
}

export default function ProfileModal({ isOpen, onClose }: ProfileModalProps) {
    const navigate = useNavigate();
    const { user } = useUserStore();

    const handleOverlayClick = (e: React.MouseEvent<HTMLDivElement>) => {
        if (e.target === e.currentTarget) {
            onClose();
        }
    };

    if (!isOpen) return null;

    return (
        <div
            className="fixed inset-0 bg-black bg-opacity-40 flex justify-center items-center z-50"
            onClick={handleOverlayClick}
        >
            <div className="bg-white rounded-lg p-6 w-72 font-poppins shadow-lg text-center relative transform transition-transform duration-300 scale-100">
                {/* Avatar */}
                <img
                    src={
                        user.avatarUrl
                            ? user.avatarUrl
                            : "https://ui-avatars.com/api/?name=User"
                    }
                    alt="avatar"
                    className="w-20 font-poppins h-20 rounded-full mx-auto mb-4 object-cover border border-gray-300"
                />

                {/* Name */}
                <p className="font-semibold font-poppins text-lg capitalize">
                    {user.firstName ?? ""} {user.lastName ?? ""}
                </p>

                {/* Email */}
                <p className="text-gray-600 font-poppins text-sm mb-6 break-words">
                    {user.userEmail ?? ""}
                </p>

                {/* Buttons */}
                <div className="flex flex-col font-poppins gap-3">
                    <button
                        className="w-full px-4 font-poppins py-2 border border-gray-300 rounded hover:bg-gray-100"
                        onClick={() => {
                            navigate("/settings");
                            onClose();
                        }}
                    >
                        Settings
                    </button>

                    <button
                        className="w-full px-4 py-2 font-poppins bg-orange-700 text-white rounded hover:bg-red-600"
                        onClick={() => {
                            AuthService.logout();    // ✅ Clear cookies/session
                            onClose();               // ✅ Close modal
                            navigate("/login");      // ✅ Redirect
                        }}
                    >
                        Logout
                    </button>
                </div>
            </div>
        </div>
    );
}
