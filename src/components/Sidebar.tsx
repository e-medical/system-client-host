import {
    LayoutDashboard,
    Users,
    User,
    Settings,
    CreditCard,
    HelpCircle,
} from "lucide-react";
import { useState } from "react";
import { NavLink } from "react-router-dom";
import logo from './../../public/logo.webp'

const Tooltip = ({ children, text }: { children: React.ReactNode; text: string }) => {
    const [visible, setVisible] = useState(false);

    return (
        <div
            className="relative flex items-center justify-center"
            onMouseEnter={() => setVisible(true)}
            onMouseLeave={() => setVisible(false)}
        >
            {children}

            {visible && (
                <div className="absolute left-full ml-2 top-1/2 transform -translate-y-1/2 px-2 py-1 text-xs rounded bg-gray-800 text-white whitespace-nowrap z-10 select-none">
                    {text}
                    <div className="absolute left-0 top-1/2 transform -translate-x-1/2 -translate-y-1/2 w-2 h-2 bg-gray-800 rotate-45"></div>
                </div>
            )}
        </div>
    );
};

export default function Sidebar() {
    const activeClass = "text-black ";
    const inactiveClass = "text-white hover:text-black";

    return (
        <div className="fixed top-0 left-0 h-full w-20 bg-[#CF8E00] flex flex-col items-center py-4">
            {/* Logo */}
            <div className="mb-10">
                <img src={logo} className="w-10 h-10" alt="Logo" />
            </div>

            {/* Navigation */}
            <nav className="flex flex-col gap-12 font-poppins">
                <NavLink
                    to="/dashboard"  // ✅ Fixed: was "/"
                    end
                    className={({ isActive }) =>
                        `${isActive ? activeClass : inactiveClass} group flex items-center justify-center`
                    }
                    aria-label="Dashboard"
                >
                    <Tooltip text="Dashboard">
                        <LayoutDashboard className="w-6 h-6 font-poppins transition-transform duration-200 group-hover:scale-110 group-hover:text-black" />
                    </Tooltip>
                </NavLink>

                <NavLink
                    to="/clients"
                    className={({ isActive }) =>
                        `${isActive ? activeClass : inactiveClass} group flex font-poppins items-center justify-center`
                    }
                    aria-label="Clients"
                >
                    <Tooltip text="Clients">
                        <Users className="w-6 h-6 transition-transform font-poppins duration-200 group-hover:scale-110 group-hover:text-black" />
                    </Tooltip>
                </NavLink>

                <NavLink
                    to="/admin"
                    className={({ isActive }) =>
                        `${isActive ? activeClass : inactiveClass} group flex items-center justify-center`
                    }
                    aria-label="Admin"
                >
                    <Tooltip text="Host Manage">
                        <User className="w-6 h-6 font-poppins transition-transform duration-200 group-hover:scale-110 group-hover:text-black" />
                    </Tooltip>
                </NavLink>

                <NavLink
                    to="/plan-pricing"
                    className={({ isActive }) =>
                        `${isActive ? activeClass : inactiveClass} group flex items-center justify-center`
                    }
                    aria-label="Plan and Pricing"
                >
                    <Tooltip text="Plan & Pricing">
                        <CreditCard className="w-6 font-poppins h-6 transition-transform duration-200 group-hover:scale-110 group-hover:text-black" />
                    </Tooltip>
                </NavLink>

                <NavLink
                    to="/faq"
                    className={({ isActive }) =>
                        `${isActive ? activeClass : inactiveClass} group flex items-center justify-center`
                    }
                    aria-label="FAQ"
                >
                    <Tooltip text="FAQ">
                        <HelpCircle className="w-6 font-poppins h-6 transition-transform duration-200 group-hover:scale-110 group-hover:text-black" />
                    </Tooltip>
                </NavLink>

                <NavLink
                    to="/settings"
                    className={({ isActive }) =>
                        `${isActive ? activeClass : inactiveClass} mt-auto group flex items-center justify-center`
                    }
                    aria-label="Settings"
                >
                    <Tooltip text="Settings">
                        <Settings className="w-6 h-6 font-poppins transition-transform duration-200 group-hover:scale-110 group-hover:text-black" />
                    </Tooltip>
                </NavLink>
            </nav>
        </div>
    );
}
