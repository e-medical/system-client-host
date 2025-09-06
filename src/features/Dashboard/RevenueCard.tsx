import { TrendingUp, TrendingDown } from "lucide-react";

interface Props {
    title: string;
    value: string;
    growth: string; // e.g., "+12%" or "-8%"
}

export default function RevenueCard({ title, value, growth }: Props) {
    const isNegative = growth.startsWith("-");

    const growthColor = isNegative
        ? "bg-red-100 font-poppins  text-red-700 border-red-300"
        : "bg-green-100 font-poppins  text-green-700 border-green-300";

    const GrowthIcon = isNegative ? TrendingDown : TrendingUp;

    return (
        <div className="relative bg-gradient-to-br from-white to-gray-50 border border-gray-200  p-5 shadow-sm  transition-shadow duration-300">
            <div className="space-y-2">
                <h3 className="text-sm font-poppins font-medium text-gray-500">{title}</h3>
                <p className="text-2xl font-poppins font-bold text-gray-900">{value}</p>
            </div>
            <div
                className={`absolute bottom-3 right-3 flex items-center gap-1 px-2 py-0.5 rounded-full font-poppins text-xs font-semibold border ${growthColor}`}
            >
                <GrowthIcon className="w-4 h-4" />
                {growth}
            </div>
        </div>
    );
}
