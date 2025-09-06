import { useEffect, useState } from "react";
import { ClientManageService } from "../Services/ClientsManageService.ts";
import { PaymentHistoryService } from "../Services/PaymentHistoryService.ts";

interface PaymentSlip {
    url: string;
    key: string;
}

interface PaymentEntry {
    id: string;
    startDate?: string;
    endDate?: string;
    totalPrice?: string;
    paymentSlip?: PaymentSlip; // updated to object type
    userId: string;
}

function formatDate(isoDate?: string) {
    if (!isoDate) return "N/A";
    const d = new Date(isoDate);
    if (isNaN(d.getTime())) return "Invalid date";
    return d.toISOString().split("T")[0];
}

export default function PaymentHistoryTable() {
    const [paymentEntries, setPaymentEntries] = useState<PaymentEntry[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const data = await ClientManageService.getSubscriptionUsers();

                const userIds: string[] =
                    data?.users
                        ?.map((user: any) => user.id || user._id)
                        .filter((id: string | undefined): id is string => !!id) || [];

                const allHistories = await Promise.all(
                    userIds.map(async (userId) => {
                        const history = await PaymentHistoryService.getUserPaymentHistory(userId);
                        return history.map((entry: any) => ({
                            ...entry,
                            userId,
                        }));
                    })
                );

                setPaymentEntries(allHistories.flat());
            } catch (error) {
                console.error("Failed to fetch payment histories", error);
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, []);

    return (
        <div>
            <h3 className="font-medium text-gray-700 font-poppins mb-2">Payment History</h3>
            <table className="w-full text-sm border border-gray-300 rounded">
                <thead className="bg-gray-100">
                <tr>
                    <th className="p-2 border-r text-left">User ID</th>
                    <th className="p-2 border-r text-left">Start Date</th>
                    <th className="p-2 border-r">Total Price</th>
                    <th className="p-2 border-r">End Date</th>
                    <th className="p-2 text-center">Payment Slip</th>
                </tr>
                </thead>
                <tbody>
                {loading ? (
                    <tr>
                        <td colSpan={5} className="p-2 text-center text-gray-400">
                            Loading...
                        </td>
                    </tr>
                ) : paymentEntries.length === 0 ? (
                    <tr>
                        <td colSpan={5} className="p-2 text-center text-gray-400">
                            No payment history found.
                        </td>
                    </tr>
                ) : (
                    paymentEntries.map((entry, idx) => (
                        <tr key={`${entry.userId}-${idx}`} className="border-b">
                            <td className="p-2 border-r">{entry.userId}</td>
                            <td className="p-2 border-r">{formatDate(entry.startDate)}</td>
                            <td className="p-2 border-r">{entry.totalPrice || "N/A"}</td>
                            <td className="p-2 border-r">{formatDate(entry.endDate)}</td>
                            <td className="p-2 text-center">
                                {entry.paymentSlip?.url ? (
                                    <a
                                        href={entry.paymentSlip.url}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="text-blue-600 underline text-xs"
                                    >
                                        View Slip
                                    </a>
                                ) : (
                                    "N/A"
                                )}
                            </td>
                        </tr>
                    ))
                )}
                </tbody>
            </table>
        </div>
    );
}
