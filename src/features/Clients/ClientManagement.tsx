import { useEffect, useState } from "react";
import Topbar from "../../components/Topbar.tsx";
import ClientTable from "../../components/Clients/ClientTable.tsx";
import { ClientManageService } from "../../Services/ClientsManageService.ts";
import { PaymentHistoryService } from "../../Services/PaymentHistoryService.ts";

export interface ClientType {
    id: string;
    name: string;
    email: string;
    address: string;
    contact: string;
    package: string;
    price: number;
    date: string;
    nextBilling: string;
    accountType?: string;
    billingType?: string;
    paymentType?: string;
    paymentSlip?: string;
    activeStatus?: boolean;
    features: {
        price: number;
        name: string;
        active: boolean;
    }[];
    billingHistory: {
        startDate: string;
        endDate: string;
        totalPrice: number;
        paymentSlip: string;
    }[];
}


interface PaginationMeta {
    total: number;
    page: number;
    limit: number;
    totalPages: number;
}

export default function ClientManagementPage() {
    const [clients, setClients] = useState<ClientType[]>([]);
    const [searchTerm, setSearchTerm] = useState("");
    const [pageMeta, setPageMeta] = useState<PaginationMeta>({
        total: 0,
        page: 1,
        limit: 5,
        totalPages: 0,
    });
    const [loading, setLoading] = useState(false);

    // Fetch clients + map billing slip URL correctly
    async function fetchClients(page: number, limit: number, search = "") {
        setLoading(true);
        try {
            const response = await ClientManageService.getSubscriptionUsers(page, limit, search);

            const formattedClients: ClientType[] = await Promise.all(
                response.users.map(async (user: any) => {
                    const userId = user._id;
                    const billingData = await PaymentHistoryService.getUserPaymentHistory(userId);

                    const formattedBilling = billingData.map((entry: any) => ({
                        invoiceId: entry._id,
                        startDate: entry.startDate?.split("T")[0] || "N/A",
                        endDate: entry.endDate?.split("T")[0] || "N/A",
                        totalPrice: entry.totalPrice || 0,
                        paymentSlip: entry.paymentSlip?.url || "",  // <--- Important fix here
                    }));

                    const nextBilling = formattedBilling.length > 0
                        ? formattedBilling[formattedBilling.length - 1].endDate
                        : "N/A";

                    return {
                        id: userId,
                        name: `${user.firstName} ${user.lastName}`,
                        email: user.userEmail,
                        address: user.hospital?.address || "N/A",
                        contact: user.hospital?.adminContact || "N/A",
                        package: user.hospital?.pricingPlan?.planId?.name || "N/A",
                        price: user.hospital?.pricingPlan?.basePrice || 0,
                        date: user.createdAt?.split("T")[0] || "N/A",
                        nextBilling,
                        accountType: user.hospital?.accountType || "N/A",
                        billingType: user.hospital?.pricingPlan?.billingType || "N/A",
                        paymentType: user.hospital?.pricingPlan?.paymentType || "N/A",
                        paymentSlip: user.hospital?.pricingPlan?.paymentSlip?.url || "",
                        features: (user.hospital?.pricingPlan?.activeSystems || []).map((f: any) => ({
                            name: f.system || "Unnamed Feature",
                            active: f.isActive,
                            price: 0,
                        })),
                        billingHistory: formattedBilling,
                        activeStatus: user.activeStatus ?? false,
                    };
                })
            );

            setClients(formattedClients);
            setPageMeta({
                total: response.total,
                page: response.page,
                limit: response.limit,
                totalPages: response.totalPages,
            });
        } catch (error) {
            console.error("Failed to fetch clients:", error);
        } finally {
            setLoading(false);
        }
    }

    useEffect(() => {
        fetchClients(pageMeta.page, pageMeta.limit, searchTerm);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    const handlePageChange = (newPage: number) => {
        if (newPage < 1 || newPage > pageMeta.totalPages) return;
        fetchClients(newPage, pageMeta.limit, searchTerm);
    };

    const handleSearchChange = (term: string) => {
        setSearchTerm(term);
        fetchClients(1, pageMeta.limit, term);
    };

    return (
        <div className="p-6">
            <Topbar showExport={false} />
            <div className="p-6 mx-2">
                <div className="bg-white font-poppins p-4 rounded-md flex justify-between items-center mb-4">
                    <input
                        type="text"
                        placeholder="Search Email"
                        value={searchTerm}
                        onChange={(e) => handleSearchChange(e.target.value)}
                        className="border rounded-md font-poppins focus:outline-none focus:border-[#CF8E00] px-3 py-2 w-64 text-sm"
                    />
                </div>

                <div className="p-4 bg-white font-poppins">
                    <ClientTable
                        clients={clients}
                        onClientsUpdate={setClients}
                        currentPage={pageMeta.page}
                        totalPages={pageMeta.totalPages}
                        onPageChange={handlePageChange}
                        loading={loading}
                    />
                </div>
            </div>
        </div>
    );
}
