import { useEffect, useState } from "react";
import Topbar from "../../components/Topbar";
import RevenueCard from "./RevenueCard";
import Chart from "./Chart";
import ClientTable from "./ClientTable";
import { HostService } from "../../Services/HostService";

function calculateGrowth(current: number, previous: number): string {
    if (!previous || previous === 0) return "0%";
    const growth = ((current - previous) / previous) * 100;
    return `${growth.toFixed(1)}%`;
}

export default function DashboardPage() {
    const [stats, setStats] = useState<any>(null);
    const [totalRevenue, setTotalRevenue] = useState<number>(0);
    const [previousRevenue, setPreviousRevenue] = useState<number>(0);

    useEffect(() => {
        const fetchStats = async () => {
            try {
                const dashboardData = await HostService.getHostDashboardStats();

                const revenueResponse = await HostService.getRevenueAnalytics();
                const revenueItem = revenueResponse.revenueData?.[0]; // safely access first item

                const fetchedTotalRevenue = revenueItem?.totalRevenue || 0;
                const fetchedPreviousRevenue = revenueResponse.previousRevenue || 0;

                setStats(dashboardData);
                setTotalRevenue(fetchedTotalRevenue);
                setPreviousRevenue(fetchedPreviousRevenue);

                console.log("📊 Dashboard Stats:", dashboardData);
                console.log("💰 Revenue Stats:", revenueResponse);
            } catch (error) {
                console.error("Error fetching dashboard data", error);
            }
        };

        fetchStats();
    }, []);

    if (!stats) return <div className="p-6">Loading...</div>;

    return (
        <div className="p-6">
            <Topbar />
            <div className="grid font-poppins grid-cols-3 px-2 gap-6 mb-6">
                <RevenueCard
                    title="Total Revenue"
                    value={`${totalRevenue} LKR`}
                    growth={calculateGrowth(totalRevenue, previousRevenue)}
                />
                <RevenueCard
                    title="Total Users"
                    value={`${stats.activeUserCount}`}
                    growth={calculateGrowth(stats.activeUserCount, stats.previousActiveUserCount)}
                />
                <RevenueCard
                    title="Inactive Users"
                    value={`${stats.inactiveUserCount}`}
                    growth={calculateGrowth(stats.inactiveUserCount, stats.previousInactiveUserCount)}
                />
            </div>

            <div className="px-2">
                <Chart />
            </div>
            <div className="mt-5 px-2">
                <ClientTable />
            </div>
        </div>
    );
}
