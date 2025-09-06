import  { useEffect, useState } from "react";
import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    Tooltip,
    ResponsiveContainer,
} from "recharts";
import { ChartsService } from "../../Services/ChartsService";
import { toastError } from "../../utils/toastUtils"; // optional for error toasts

type RevenueData = { month: string; revenue: number };
type FilterType = "All" | "Q1" | "Q2" | "Q3" | "Q4";

export default function Chart() {
    const [data, setData] = useState<RevenueData[]>([]);
    const [filter, setFilter] = useState<FilterType>("All");

    useEffect(() => {
        const fetchRevenueData = async () => {
            try {
                const res = await ChartsService.getRevenueAnalytics();
                const revenueData = res?.revenueData?.[0]?.monthlyData || [];
                setData(revenueData); // [{ month: "Jan", revenue: 400 }, ...]
            } catch (error: any) {
                console.error("Error fetching revenue data", error);
                toastError("Failed to fetch revenue data.");
            }
        };

        fetchRevenueData();
    }, []);

    // Dynamically slice data for quarters
    const filters: Record<FilterType, RevenueData[]> = {
        All: data,
        Q1: data.slice(0, 3),
        Q2: data.slice(3, 6),
        Q3: data.slice(6, 9),
        Q4: data.slice(9, 12),
    };

    return (
        <div className="bg-white p-4 rounded-lg shadow">
            <div className="flex justify-between items-center mb-4">
                <h2 className="text-lg font-poppins font-semibold text-gray-700">Monthly Revenue</h2>
                <select
                    value={filter}
                    onChange={(e) => setFilter(e.target.value as FilterType)}
                    className="border border-gray-300 rounded px-2 py-1 text-sm font-poppins text-gray-700"
                >
                    {Object.keys(filters).map((key) => (
                        <option key={key} value={key}>
                            {key === "All" ? "Full Year" : key}
                        </option>
                    ))}
                </select>
            </div>

            <ResponsiveContainer width="100%" height={300}>
                <BarChart data={filters[filter]} barSize={40}>
                    <XAxis dataKey="month" stroke="#000" />
                    <YAxis
                        stroke="#000"
                        label={{
                            value: "Revenue (LKR)",
                            angle: -90,
                            position: "insideLeft",
                            dy: 60,
                        }}
                    />
                    <Tooltip
                        wrapperStyle={{ color: "#000" }}
                        contentStyle={{
                            backgroundColor: "#fff",
                            borderColor: "#000",
                            color: "#000",
                        }}
                        formatter={(value) => `LKR ${value}`}
                    />
                    <Bar dataKey="revenue" fill="#4AA7AC" />
                </BarChart>
            </ResponsiveContainer>
        </div>
    );
}


