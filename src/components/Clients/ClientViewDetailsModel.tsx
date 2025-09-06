import { X } from "lucide-react";
import type { ClientType } from "../../features/Clients/ClientManagement.tsx"; // adjust import path if needed

interface Props {
    client: ClientType;
    onClose: () => void;
}


export default function ClientViewDetailsModal({ client, onClose }: Props) {
    const latestBilling = client.billingHistory.at(-1);
    const nextBillingDate = latestBilling?.endDate || "N/A";

    return (
        <div className="fixed inset-0 bg-black bg-opacity-30 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto shadow-xl relative">
                {/* Header */}
                <div className="sticky top-0 bg-white flex justify-between items-center p-4 border-b z-10">
                    <h2 className="text-xl font-poppins font-semibold">Client Details</h2>
                    <button
                        onClick={onClose}
                        aria-label="Close"
                        className="text-gray-600 font-poppins hover:text-gray-800"
                    >
                        <X size={24} />
                    </button>
                </div>

                <div className="p-6 space-y-6">
                    {/* Basic Info Table */}
                    <table className="w-full text-sm font-poppins border border-gray-300 rounded mb-6">
                        <tbody>
                        <tr className="border-b">
                            <td className="p-2 font-semibold border-r">ID</td>
                            <td className="p-2">{client.id}</td>
                            <td className="p-2 font-semibold border-l border-r">Client Name</td>
                            <td className="p-2">{client.name}</td>
                        </tr>
                        <tr className="border-b">
                            <td className="p-2 font-semibold border-r">Email</td>
                            <td className="p-2">{client.email}</td>
                            <td className="p-2 font-semibold border-l border-r">Address</td>
                            <td className="p-2">{client.address}</td>
                        </tr>
                        <tr className="border-b">
                            <td className="p-2 font-semibold border-r">Contact</td>
                            <td className="p-2">{client.contact}</td>
                            <td className="p-2 font-semibold border-l border-r">Package</td>
                            <td className="p-2">{client.package}</td>
                        </tr>
                        <tr>
                            <td className="p-2 font-semibold border-r rounded-bl-lg">Price</td>
                            <td className="p-2 rounded-bl-lg">{client.price} LKR</td>
                            <td className="p-2 font-semibold border-l border-r rounded-br-lg">Date</td>
                            <td className="p-2 rounded-br-lg">{client.date}</td>
                        </tr>
                        </tbody>
                    </table>

                    {/* Package Details */}
                    <div>
                        <h3 className="font-semibold font-poppins mb-2">Package Details</h3>
                        <table className="w-full font-poppins text-sm border border-gray-300 rounded mb-6">
                            <tbody>
                            <tr className="border-b">
                                <td className="p-2 font-semibold border-r">Name</td>
                                <td className="p-2">{client.package}</td>
                            </tr>
                            <tr className="border-b">
                                <td className="p-2 font-semibold border-r">Price</td>
                                <td className="p-2">{client.price} LKR</td>
                            </tr>
                            <tr className="border-b">
                                <td className="p-2 font-semibold border-r">Next Billing</td>
                                <td className="p-2">{nextBillingDate}</td>
                            </tr>
                            <tr className="border-b">
                                <td className="p-2 font-semibold border-r">Status</td>
                                <td className="p-2">
                                    {client.activeStatus ? (
                                        <span className="text-green-600 font-semibold">Active</span>
                                    ) : (
                                        <span className="text-yellow-500 font-semibold">Pending</span>
                                    )}
                                </td>
                            </tr>
                            <tr className="border-b">
                                <td className="p-2 font-semibold border-r">Account Type</td>
                                <td className="p-2">{client.accountType || "N/A"}</td>
                            </tr>
                            <tr className="border-b">
                                <td className="p-2 font-semibold border-r">Billing Type</td>
                                <td className="p-2">{client.billingType || "N/A"}</td>
                            </tr>
                            <tr className="border-b">
                                <td className="p-2 font-semibold border-r">Payment Type</td>
                                <td className="p-2">{client.paymentType || "N/A"}</td>
                            </tr>
                            <tr>
                                <td className="p-2 font-semibold border-r">Payment Slip</td>
                                <td className="p-2">
                                    {client.paymentSlip ? (
                                        <a
                                            href={client.paymentSlip}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="text-blue-600 underline text-sm"
                                        >
                                            View Slip
                                        </a>
                                    ) : (
                                        "N/A"
                                    )}
                                </td>
                            </tr>
                            </tbody>
                        </table>
                    </div>

                    {/* Features */}
                    <div>
                        <h3 className="font-semibold font-poppins mb-2">Package Features</h3>
                        <table className="w-full font-poppins text-sm border border-gray-300 rounded mb-6">
                            <thead className="bg-gray-100">
                            <tr>
                                <th className="p-2 border-r text-left">Feature</th>
                                <th className="p-2 text-center">Active</th>
                            </tr>
                            </thead>
                            <tbody>
                            {client.features.map((feature, i) => (
                                <tr
                                    key={i}
                                    className="border-b"
                                >
                                    <td className={`p-2 border-r ${feature.active ? "text-green-600" : "text-gray-500"}`}>
                                        {feature.name}
                                    </td>
                                    <td className="p-2 text-center">{feature.active ? "✓" : "-"}</td>
                                </tr>
                            ))}
                            </tbody>
                        </table>
                    </div>

                    {/* Billing History */}
                    <div>
                        <h3 className="font-semibold font-poppins mb-2">Payment History</h3>
                        <table className="w-full text-sm font-poppins border border-gray-300 rounded">
                            <thead className="bg-gray-100">
                            <tr>
                                <th className="p-2 border-r text-left">Start Date</th>
                                <th className="p-2 border-r">End Date</th>
                                <th className="p-2 border-r">Amount</th>
                                <th className="p-2 text-center">Slip</th>
                            </tr>
                            </thead>
                            <tbody>
                            {client.billingHistory.length > 0 ? (
                                client.billingHistory.map((bill, i) => (
                                    <tr key={i} className="border-b">
                                        <td className="p-2 border-r">{bill.startDate}</td>
                                        <td className="p-2 border-r">{bill.endDate}</td>
                                        <td className="p-2 border-r">{bill.totalPrice} LKR</td>
                                        <td className="p-2 text-center">
                                            {bill.paymentSlip ? (
                                                <a
                                                    href={bill.paymentSlip}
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
                            ) : (
                                <tr>
                                    <td colSpan={4} className="p-4 text-center text-gray-500">
                                        No billing history available
                                    </td>
                                </tr>
                            )}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>
    );
}
