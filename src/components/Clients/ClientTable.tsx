import { useState } from "react";
import { Eye, Pencil, Trash2 } from "lucide-react";
import ClientDetailsModal from "../../components/Clients/ClientViewDetailsModel";
import ClientDetailsUpdateModal from "./ClientDetailsUpdateModal";
import { ClientManageService } from "../../Services/ClientsManageService";
import { toastSuccess, toastError } from "../../utils/toastUtils";
import type { ClientType } from "../../types/client.ts";

interface Props {
    clients: ClientType[];
    onClientsUpdate: (updatedClients: ClientType[]) => void;
    currentPage: number;
    totalPages: number;
    onPageChange: (page: number) => void;
    loading?: boolean;
}

export default function ClientTable({
                                        clients,
                                        onClientsUpdate,
                                        currentPage,
                                        totalPages,
                                        onPageChange,
                                        loading = false,
                                    }: Props) {
    const [viewClient, setViewClient] = useState<ClientType | null>(null);
    const [editClient, setEditClient] = useState<ClientType | null>(null);
    const [deleteClient, setDeleteClient] = useState<ClientType | null>(null);
    const [isDeleting, setIsDeleting] = useState(false);

    const handleClientUpdate = async (updatedClient: ClientType) => {
        try {
            // Convert price to string before sending to API (fixes TS2345)
            const clientForUpdate = {
                ...updatedClient,
                price: updatedClient.price.toString(),
            };

            await ClientManageService.updateSubscriptionUser(updatedClient.id, clientForUpdate);

            // Keep updatedClient as is with price as number for UI state
            const updatedList = clients.map((c) =>
                c.id === updatedClient.id ? updatedClient : c
            );

            onClientsUpdate(updatedList);
            setEditClient(null);

            toastSuccess("Client updated successfully!");
        } catch (error) {
            console.error("Failed to update client:", error);
            toastError("Failed to update client. Please try again.");
        }
    };

    const openDeleteModal = (client: ClientType) => {
        setDeleteClient(client);
    };

    const closeDeleteModal = () => {
        setDeleteClient(null);
    };

    const confirmDelete = async () => {
        if (!deleteClient) return;

        setIsDeleting(true);
        try {
            await ClientManageService.deleteSubscriptionUser(deleteClient.id);

            const updatedList = clients.filter((c) => c.id !== deleteClient.id);
            onClientsUpdate(updatedList);

            toastSuccess("Client deleted successfully!");
            closeDeleteModal();
        } catch (error) {
            console.error("Failed to delete client:", error);
            toastError("Failed to delete client. Please try again.");
        } finally {
            setIsDeleting(false);
        }
    };

    return (
        <>
            <table className="min-w-full font-poppins border border-gray-300 rounded text-sm">
                <thead className="bg-gray-white">
                <tr>
                    <th className="p-2 border-r">ID</th>
                    <th className="p-2 border-r">Name</th>
                    <th className="p-2 border-r">Email</th>
                    <th className="p-2 border-r">Address</th>
                    <th className="p-2 border-r">Contact</th>
                    <th className="p-2 border-r">Package</th>
                    <th className="p-2 border-r">Price</th>
                    <th className="p-2 border-r">Date</th>
                    <th className="p-2 border-r">Actions</th>
                </tr>
                </thead>
                <tbody>
                {loading ? (
                    <tr>
                        <td colSpan={9} className="text-center p-4">
                            Loading...
                        </td>
                    </tr>
                ) : clients.length === 0 ? (
                    <tr>
                        <td colSpan={9} className="text-center p-4">
                            No clients found.
                        </td>
                    </tr>
                ) : (
                    clients.map((client) => (
                        <tr
                            key={client.id}
                            className="border-b text-center hover:bg-gray-50"
                        >
                            <td className="p-2">{client.id}</td>
                            <td className="p-2">{client.name}</td>
                            <td className="p-2">{client.email}</td>
                            <td className="p-2">{client.address}</td>
                            <td className="p-2">{client.contact}</td>
                            <td className="p-2">{client.package}</td>
                            <td className="p-2">{client.price} LKR</td>
                            <td className="p-2">{client.date}</td>
                            <td className="p-2 flex gap-2 justify-center items-center">
                                <button title="View" onClick={() => setViewClient(client)}>
                                    <Eye className="text-blue-600 hover:text-blue-800 w-5 h-5" />
                                </button>
                                <button title="Edit" onClick={() => setEditClient(client)}>
                                    <Pencil className="text-green-600 hover:text-green-800 w-5 h-5" />
                                </button>
                                <button
                                    title="Delete"
                                    onClick={() => openDeleteModal(client)}
                                    disabled={isDeleting}
                                >
                                    <Trash2 className="text-red-600 hover:text-red-800 w-5 h-5" />
                                </button>
                            </td>
                        </tr>
                    ))
                )}
                </tbody>
            </table>

            <div className="flex justify-center items-center gap-3 mt-4 font-poppins">
                <button
                    onClick={() => onPageChange(currentPage - 1)}
                    className="px-3 py-1 border rounded hover:bg-gray-200 disabled:opacity-50"
                    disabled={currentPage === 1 || loading}
                >
                    Prev
                </button>

                {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                    <button
                        key={page}
                        onClick={() => onPageChange(page)}
                        disabled={loading}
                        className={`px-3 py-1 rounded border ${
                            currentPage === page
                                ? "bg-[#CF8E00] text-white"
                                : "border-gray-400 hover:bg-gray-200"
                        }`}
                    >
                        {page}
                    </button>
                ))}

                <button
                    onClick={() => onPageChange(currentPage + 1)}
                    className="px-3 py-1 border rounded hover:bg-gray-200 disabled:opacity-50"
                    disabled={currentPage === totalPages || loading}
                >
                    Next
                </button>
            </div>

            {/* Client Details Modal */}
            {viewClient && (
                <ClientDetailsModal client={viewClient} onClose={() => setViewClient(null)} />
            )}

            {/* Client Edit Modal */}
            {editClient && (
                <ClientDetailsUpdateModal
                    client={editClient}
                    onClose={() => setEditClient(null)}
                    onUpdate={handleClientUpdate}
                />
            )}

            {/* Inline Confirm Delete Modal */}
            {deleteClient && (
                <div className="fixed inset-0 bg-black bg-opacity-30 flex items-center justify-center z-50">
                    <div className="bg-white p-6 rounded shadow-lg max-w-sm w-full">
                        <p className="mb-4 text-center font-poppins">
                            Are you sure you want to delete <strong>{deleteClient.name}</strong>?
                        </p>
                        <div className="flex justify-center gap-4">
                            <button
                                onClick={confirmDelete}
                                disabled={isDeleting}
                                className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700 disabled:opacity-50"
                            >
                                {isDeleting ? "Deleting..." : "Delete"}
                            </button>
                            <button
                                onClick={closeDeleteModal}
                                disabled={isDeleting}
                                className="bg-gray-300 px-4 py-2 rounded hover:bg-gray-400"
                            >
                                Cancel
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </>
    );
}
