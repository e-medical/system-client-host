import { useEffect, useState } from 'react';
import { Eye } from 'lucide-react';
import ClientDetailsModal, { type ClientType } from '../../components/ClientDetailsModal.tsx';
import { SubscriptionService } from '../../Services/subscriptionsService.ts';
import { toast } from 'react-hot-toast';

export default function ClientTable() {
    const [clients, setClients] = useState<(ClientType & {
        status: 'active' | 'pending' | 'due';
        hospitalName: string;
        accountType: string;
        billingType: string;
        paymentType: string;
        paymentSlip?: string;
        adminContact: string;
        hospitalId: string;
    })[]>([]);

    const [selectedClient, setSelectedClient] = useState<ClientType | null>(null);
    const [toggle, setToggle] = useState(false); // false = Pending, true = Due
    const [searchTerm, setSearchTerm] = useState(""); // ✅ new state

    useEffect(() => {
        const fetchClients = async () => {
            try {
                const res = await SubscriptionService.listUsersWithPendingSubscriptions();
                const data = res?.data || [];

                const transformed = data.flatMap((user: any) =>
                    user.pendingSubscriptions.map((sub: any) => ({
                        id: sub.subscriptionId || '',
                        name: `${user.firstName || ''} ${user.lastName || ''}`,
                        email: user.userEmail || '',
                        address: user.hospital?.address || '',
                        adminContact: user.hospital?.adminContact || '',
                        package: sub.planName || '',
                        price: sub.totalPrice ? `${sub.totalPrice} LKR` : '',
                        date: sub.startDate?.split('T')[0] || '',
                        nextBilling: sub.endDate?.split('T')[0] || '',
                        hospitalName: sub.hospitalName || 'N/A',
                        accountType: sub.accountType || '',
                        billingType: sub.billingType || '',
                        paymentType: sub.paymentType || '',
                        paymentSlip: sub.paymentSlip?.url || '',
                        status: sub.paymentStatus?.toLowerCase() || 'pending',
                        features: (user.hospital?.pricingPlan?.activeSystems || []).map((sys: any) => ({
                            name: sys.system,
                            active: sys.isActive,
                        })),
                        billingHistory: sub.paymentHistory || [],
                        hospitalId: user.hospital?._id || '',
                    }))
                );

                setClients(transformed);
            } catch (error: any) {
                console.error("Fetch error:", error?.response?.data || error.message || error);
            }
        };

        fetchClients();
    }, []);

    const handleApprove = async (subscriptionId: string, hospitalId: string) => {
        try {
            const data = {
                subscriptionId,
                hospitalId,
                approve: true,
            };
            await SubscriptionService.verifyHospitalAccount(data);
            toast.success("Approved successfully!");
            setClients(prev => prev.filter(client => client.id !== subscriptionId));
        } catch (error) {
            toast.error("Failed to approve. Try again.");
            console.error(error);
        }
    };

    // ✅ Step 1: Filter by toggle status (pending/due)
    let filteredClients = clients.filter(client =>
        toggle ? client.status === 'due' : client.status === 'pending'
    );

    // ✅ Step 2: Apply search filter
    if (searchTerm.trim()) {
        const lowerSearch = searchTerm.toLowerCase();
        filteredClients = filteredClients.filter(client =>
            client.email.toLowerCase().includes(lowerSearch) ||
            client.adminContact.toLowerCase().includes(lowerSearch)
        );
    }

    return (
        <div className="bg-white p-4 rounded-lg shadow overflow-x-auto relative">
            <div
                className="absolute top-4 right-4 flex items-center gap-3 select-none cursor-pointer z-10"
                onClick={() => setToggle((prev) => !prev)}
            >
                <span className="text-sm font-poppins text-gray-700">
                    {toggle ? 'Due Users' : 'Pending Users'}
                </span>
                <div className={`w-14 h-7 flex items-center rounded-full p-1 transition-colors duration-300 ${toggle ? 'bg-blue-600' : 'bg-gray-300'}`}>
                    <div className={`bg-white w-5 h-5 rounded-full shadow-md transform transition-transform duration-300 ${toggle ? 'translate-x-7' : 'translate-x-0'}`} />
                </div>
            </div>

            {/* ✅ Search input */}
            <div className="flex justify-center mb-3">
                <input
                    type="text"
                    placeholder="Search Email/Phone number"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-64 border px-3 py-1 font-poppins rounded-md text-sm"
                />
            </div>

            <table className="min-w-full text-sm font-poppins text-left">
                <thead>
                <tr className="border-b text-gray-600">
                    <th className="p-2">ID</th>
                    <th className="p-2">Client Name</th>
                    <th className="p-2">Email</th>
                    <th className="p-2">Address</th>
                    <th className="p-2">Contact</th>
                    <th className="p-2">Package</th>
                    <th className="p-2">Price</th>
                    <th className="p-2">Date</th>
                    <th className="p-2">Action</th>
                </tr>
                </thead>
                <tbody>
                {filteredClients.length > 0 ? (
                    filteredClients.map((client) => {
                        const isApprovable = new Date(client.date) <= new Date();
                        return (
                            <tr key={client.id} className="border-b hover:bg-gray-50">
                                <td className="p-2">{client.id?.slice(0, 10)}</td>
                                <td className="p-2">{client.name}</td>
                                <td className="p-2">{client.email}</td>
                                <td className="p-2">{client.address}</td>
                                <td className="p-2">{client.adminContact}</td>
                                <td className="p-2">{client.package}</td>
                                <td className="p-2">{client.price}</td>
                                <td className="p-2">{client.date}</td>
                                <td className="p-2 flex gap-2 items-center">
                                    <button title="View" onClick={() => setSelectedClient(client)}>
                                        <Eye className="w-4 h-4 text-blue-600" />
                                    </button>
                                    {isApprovable && client.hospitalId && (
                                        <button
                                            onClick={() => handleApprove(client.id, client.hospitalId)}
                                            className="text-green-600 text-xs border border-green-600 px-2 py-0.5 rounded hover:bg-green-100 transition"
                                        >
                                            Approve
                                        </button>
                                    )}
                                </td>
                            </tr>
                        );
                    })
                ) : (
                    <tr>
                        <td colSpan={9} className="p-4 text-center text-gray-500">
                            No users found.
                        </td>
                    </tr>
                )}
                </tbody>
            </table>

            {selectedClient && (
                <ClientDetailsModal client={selectedClient} onClose={setSelectedClient} />
            )}
        </div>
    );
}
