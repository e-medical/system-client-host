import {type Dispatch, type SetStateAction,} from "react";
import { X } from "lucide-react";
import PaymentHistoryTable from "./PaymentHistoryTable.tsx";

export interface ClientType {
    id: string;
    name: string;
    email: string;
    address: string;
    adminContact: string;
    package: string;
    price: string;
    date: string;
    nextBilling: string;
    hospitalName: string;
    accountType: string;
    billingType: string;
    paymentType: string;
    paymentSlip?: string;
    features: { name: string; active: boolean }[];
    billingHistory: {
        id: string;
        amount: string;
        date: string;
        startDate?: string;
        paymentSlip?: string;
    }[];
    status: "active" | "pending" | "due";
}

interface Props {
    client: ClientType;
    onClose: Dispatch<SetStateAction<ClientType | null>>;
}

export default function ClientDetailsModal({ client, onClose }: Props) {
    return (
        <div className="fixed inset-0 bg-black bg-opacity-30 flex items-center justify-center z-50">
            <div className="bg-white w-full max-w-4xl shadow-xl max-h-[90vh] flex flex-col rounded-2xl">
                {/* Header */}
                <div className="sticky top-0 bg-white z-20 flex justify-between items-center py-3 px-6 border-b border-gray-300">
                    <h2 className="text-lg font-poppins font-semibold">Client Details</h2>
                    <button
                        onClick={() => onClose(null)}
                        className="text-gray-600 hover:text-gray-500"
                        aria-label="Close"
                    >
                        <X className="w-6 h-6" />
                    </button>
                </div>

                {/* Scrollable content */}
                <div className="overflow-y-auto p-6 flex-1">
                    {/* Overview */}
                    <div className="mb-6">
                        <table className="w-full text-sm border border-gray-300 rounded">
                            <tbody>
                            <tr className="border-b font-poppins">
                                <td className="p-2 font-semibold border-r">ID</td>
                                <td className="p-2">{client.id}</td>
                                <td className="p-2 font-semibold border-l border-r">
                                    Client Name
                                </td>
                                <td className="p-2">{client.name}</td>
                            </tr>
                            <tr className="border-b">
                                <td className="p-2 font-semibold border-r">Email</td>
                                <td className="p-2">{client.email}</td>
                                <td className="p-2 font-semibold border-l border-r">
                                    Address
                                </td>
                                <td className="p-2">{client.address}</td>
                            </tr>
                            <tr className="border-b">
                                <td className="p-2 font-semibold border-r">Contact</td>
                                <td className="p-2">{client.adminContact}</td>
                                <td className="p-2 font-semibold border-l border-r">
                                    Package
                                </td>
                                <td className="p-2">{client.package}</td>
                            </tr>
                            <tr>
                                <td className="p-2 font-semibold border-r rounded-bl-lg">
                                    Price
                                </td>
                                <td className="p-2 rounded-bl-lg">{client.price}</td>
                                <td className="p-2 font-semibold border-l border-r rounded-br-lg">
                                    Hospital Name
                                </td>
                                <td className="p-2 rounded-br-lg">{client.hospitalName}</td>
                            </tr>
                            </tbody>
                        </table>
                    </div>

                    {/* Package Details */}
                    <div className="mb-6">
                        <h3 className="font-medium font-poppins text-gray-700 mb-2">
                            Package Details
                        </h3>
                        <table className="w-full text-sm border border-gray-300 rounded">
                            <tbody>
                            <tr className="border-b">
                                <td className="p-2 font-semibold border-r">Name</td>
                                <td className="p-2">{client.package}</td>
                            </tr>
                            <tr className="border-b">
                                <td className="p-2 font-semibold border-r">Price</td>
                                <td className="p-2">{client.price}</td>
                            </tr>
                            <tr className="border-b">
                                <td className="p-2 font-semibold border-r">Next Billing</td>
                                <td className="p-2">{client.nextBilling}</td>
                            </tr>
                            <tr className="border-b">
                                <td className="p-2 font-semibold border-r">Status</td>
                                <td
                                    className={`p-2 font-semibold ${
                                        client.status === "due"
                                            ? "text-red-600"
                                            : client.status === "pending"
                                                ? "text-yellow-600"
                                                : "text-green-600"
                                    }`}
                                >
                                    {client.status.charAt(0).toUpperCase() +
                                        client.status.slice(1)}
                                </td>
                            </tr>
                            <tr className="border-b">
                                <td className="p-2 font-semibold border-r">Account Type</td>
                                <td className="p-2">{client.accountType}</td>
                            </tr>
                            <tr className="border-b">
                                <td className="p-2 font-semibold border-r">Billing Type</td>
                                <td className="p-2">{client.billingType}</td>
                            </tr>
                            <tr className="border-b">
                                <td className="p-2 font-semibold border-r">Payment Type</td>
                                <td className="p-2">{client.paymentType}</td>
                            </tr>
                            <tr>
                                <td className="p-2 font-semibold border-r">Payment Slip</td>
                                <td className="p-2">
                                    {client.paymentSlip ? (
                                        <a
                                            href={client.paymentSlip}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="inline-block"
                                        >
                                            <img
                                                src={client.paymentSlip}
                                                alt="Payment Slip"
                                                className="h-16 w-auto rounded border border-gray-300 object-cover hover:opacity-90 transition"
                                            />
                                        </a>
                                    ) : (
                                        <span className="text-gray-400">N/A</span>
                                    )}
                                </td>
                            </tr>
                            </tbody>
                        </table>
                    </div>

                    {/* Package Features */}
                    <div className="mb-6">
                        <h3 className="font-medium font-poppins text-gray-700 mb-2">
                            Package Features
                        </h3>
                        <table className="w-full text-sm border border-gray-300 rounded">
                            <thead className="bg-gray-100">
                            <tr>
                                <th className="p-2 border-r text-left">Feature</th>
                                <th className="p-2 text-center">Active</th>
                            </tr>
                            </thead>
                            <tbody>
                            {client.features.map((feature, i) => (
                                <tr key={i} className="border-b">
                                    <td
                                        className={`p-2 border-r ${
                                            feature.active
                                                ? "text-green-600"
                                                : "text-gray-500"
                                        }`}
                                    >
                                        {feature.name}
                                    </td>
                                    <td className="p-2 text-center">
                                        {feature.active ? "✓" : "-"}
                                    </td>
                                </tr>
                            ))}
                            </tbody>
                        </table>
                    </div>

                    {/* Billing History (Now external) */}
                    <PaymentHistoryTable />


                </div>
            </div>
        </div>
    );
}
