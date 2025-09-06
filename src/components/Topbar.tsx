import { useEffect, useState } from "react";
import { Calendar, Download } from "lucide-react";
import ProfileModal from "../components/ProfileModal";
import { useUserStore } from "../store/useUserStore";

export default function Topbar({ showFilter = true, showExport = true }) {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [showModal, setShowModal] = useState(false);
    const [greeting, setGreeting] = useState(getGreeting());
    const { user, fetchUser } = useUserStore();

    function getGreeting() {
        const hour = new Date().getHours();
        if (hour >= 5 && hour < 12) return "Good Morning";
        if (hour >= 12 && hour < 17) return "Good Afternoon";
        if (hour >= 17 && hour < 21) return "Good Evening";
        return "Good Night";
    }

    // ✅ Fetch user on mount (from Zustand)
    useEffect(() => {
        fetchUser();
    }, []);

    // ✅ Update greeting every minute
    useEffect(() => {
        const interval = setInterval(() => {
            const newGreeting = getGreeting();
            setGreeting((prev) => (prev !== newGreeting ? newGreeting : prev));
        }, 60000);
        return () => clearInterval(interval);
    }, []);

    // ✅ Handle modal mount/unmount
    useEffect(() => {
        if (isModalOpen) {
            setShowModal(true);
        } else {
            const timeout = setTimeout(() => setShowModal(false), 300);
            return () => clearTimeout(timeout);
        }
    }, [isModalOpen]);

    return (
        <>
            <div className="flex justify-between items-start px-4 mb-6">
                {/* Greeting and subtitle */}
                <div>
                    <h2 className="text-xl font-poppins font-semibold">
                        {greeting} {user.firstName ?? "User"} 👋
                    </h2>
                    <p className="text-sm font-poppins text-gray-500 mt-1">
                        Here’s what’s happening with your store today
                    </p>
                </div>

                {/* Avatar + User Info + Buttons */}
                <div className="rounded-md font-poppins p-4 flex items-center gap-4 w-fit">
                    {/* Avatar */}
                    <img
                        src={
                            user.avatarUrl
                                ? user.avatarUrl
                                : "https://ui-avatars.com/api/?name=User"
                        }
                        alt="avatar"
                        className="w-12 h-12 rounded-full object-cover cursor-pointer border border-gray-300"
                        onClick={() => setIsModalOpen(true)}
                    />

                    {/* Name & Email */}
                    <div className="text-sm">
                        <p className="font-semibold text-gray-800">
                            {user.firstName ?? ""} {user.lastName ?? ""}
                        </p>
                        <p className="text-gray-500 font-poppins text-xs">{user.userEmail ?? ""}</p>
                    </div>

                    {/* Optional Buttons */}
                    <div className="flex gap-2">
                        {showFilter && (
                            <button className="flex items-center font-poppins gap-2 px-3 py-1.5 border border-gray-300 rounded text-sm text-gray-700 hover:bg-gray-100">
                                <Calendar className="w-4 h-4" />
                                Last Filter
                            </button>
                        )}
                        {showExport && (
                            <button className="flex font-poppins items-center gap-2 px-3 py-1.5 bg-[#CF8E00] text-white rounded text-sm">
                                <Download className="w-4 h-4 font-poppins" />
                                Export
                            </button>
                        )}
                    </div>
                </div>
            </div>

            {/* Profile Modal */}
            {showModal && (
                <ProfileModal
                    isOpen={isModalOpen}
                    onClose={() => setIsModalOpen(false)}
                />
            )}
        </>
    );
}
