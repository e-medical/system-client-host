import { useEffect, useState } from "react";
import { Eye, Pencil, Trash2 } from "lucide-react";
import { HostService } from "../../Services/HostService.ts";
import HostFormModal from "../../components/Host/HostFormModal";
import Topbar from "../../components/Topbar.tsx";
import toast from "react-hot-toast";

export interface HostType {
    isActive?: boolean;
    _id: string;
    firstName?: string;
    lastName?: string;
    userEmail?: string;
    roles?: string[];
    activeStatus?: boolean;
    createdAt?: string;
}

const ConfirmDeleteModal = ({
                                isOpen,
                                onConfirm,
                                onCancel,
                                title = "Are you sure to delete?",
                                message = "This host will be permanently removed from the system.",
                            }: {
    isOpen: boolean;
    onConfirm: () => void;
    onCancel: () => void;
    title?: string;
    message?: string;
}) => {
    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50">
            <div className="bg-white p-6 rounded-lg shadow-lg w-full max-w-md">
                <h3 className="text-lg font-semibold mb-2">{title}</h3>
                <p className="text-sm text-gray-600 mb-6">{message}</p>
                <div className="flex justify-end gap-3">
                    <button
                        onClick={onCancel}
                        className="px-4 py-2 rounded bg-gray-200 hover:bg-gray-300 text-gray-800"
                    >
                        Cancel
                    </button>
                    <button
                        onClick={onConfirm}
                        className="px-4 py-2 rounded bg-red-600 hover:bg-red-700 text-white"
                    >
                        Delete
                    </button>
                </div>
            </div>
        </div>
    );
};

export default function AdminPage() {
    const [hosts, setHosts] = useState<HostType[]>([]);
    const [selectedHost, setSelectedHost] = useState<HostType | null>(null);
    const [modalOpen, setModalOpen] = useState(false);
    const [viewOnly, setViewOnly] = useState(false);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [deletingId, setDeletingId] = useState<string | null>(null);
    const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

    const [currentPage, setCurrentPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);
    const pageSize = 10;

    useEffect(() => {
        fetchHosts(1);
    }, []);

    const fetchHosts = async (page = 1) => {
        setLoading(true);
        setError(null);
        try {
            const res = await HostService.getAllHosts(page, pageSize);
            if (res.success && Array.isArray(res.data)) {
                setHosts(res.data);
                setTotalPages(res.pagination?.totalPages || 1);
                setCurrentPage(res.pagination?.currentPage || page);
            } else {
                setError("Failed to load hosts.");
            }
        } catch (err) {
            console.error(err);
            setError("An error occurred while fetching hosts.");
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async (id: string) => {
        setDeletingId(id);
        try {
            await HostService.deleteHost(id, {});
            toast.success("Host deleted successfully!");
            // After deletion, reload current page (in case last item of page was deleted)
            // Optional: if current page is beyond total pages, you could adjust page number
            await fetchHosts(currentPage);
        } catch (err) {
            console.error("Delete failed", err);
            toast.error("Failed to delete host.");
        } finally {
            setDeletingId(null);
            setConfirmDeleteId(null);
        }
    };

    const handleToggleActive = async (id: string, currentStatus: boolean) => {
        setHosts((prev) =>
            prev.map((host) =>
                host._id === id ? { ...host, activeStatus: !currentStatus } : host
            )
        );

        try {
            const res = await HostService.toggleHostStatus(id, !currentStatus);
            if (!res.success) {
                throw new Error("Failed to update host status");
            }
        } catch (err) {
            console.error(err);
            toast.error("Failed to update host status");

            setHosts((prev) =>
                prev.map((host) =>
                    host._id === id ? { ...host, activeStatus: currentStatus } : host
                )
            );
        }
    };

    const handleOpenModal = (host?: HostType, view = false) => {
        setSelectedHost(host ?? null);
        setViewOnly(view);
        setModalOpen(true);
    };

    const handleSave = async (_: HostType) => {
        await fetchHosts(currentPage);
        setModalOpen(false);
    };

    return (
        <div className="p-6">
            <Topbar showExport={false} showFilter={false} />

            <div className="flex bg-white p-6 mx-2 justify-between items-center mb-4">
                <h2 className="text-xl font-semibold">Manage Host</h2>
                <button
                    onClick={() => handleOpenModal()}
                    className="bg-[#CF8E00] hover:bg-yellow-600 text-white px-4 py-2 rounded"
                >
                    + Add Host
                </button>
            </div>

            <div className="bg-white p-4 mx-2">
                {loading ? (
                    <div className="text-center py-10">Loading hosts...</div>
                ) : error ? (
                    <div className="text-center text-red-500 py-10">{error}</div>
                ) : (
                    <>
                        <table className="w-full bg-white text-sm border rounded shadow">
                            <thead className="bg-gray-100 font-poppins text-gray-700">
                            <tr>
                                <th className="p-2 border font-poppins">#ID</th>
                                <th className="p-2 border font-poppins">Host Name</th>
                                <th className="p-2 border font-poppins">Username</th>
                                <th className="p-2 border font-poppins">Role</th>
                                <th className="p-2 border font-poppins">Active</th>
                                <th className="p-2 border font-poppins">Date</th>
                                <th className="p-2 border font-poppins">Actions</th>
                            </tr>
                            </thead>
                            <tbody>
                            {hosts.map((host, index) => (
                                <tr key={host._id} className="text-center font-poppins hover:bg-gray-50">
                                    <td className="border font-poppins p-2">#{(currentPage - 1) * pageSize + index + 1}</td>
                                    <td className="border font-poppins p-2">
                                        {host.firstName} {host.lastName}
                                    </td>
                                    <td className="border font-poppins p-2">{host.userEmail}</td>
                                    <td className="border font-poppins p-2">{host.roles?.[0] || "Host"}</td>
                                    <td className="border font-poppins p-2">
                                        <label className="inline-flex font-poppins items-center cursor-pointer">
                                            <input
                                                type="checkbox"
                                                className="sr-only"
                                                checked={host.activeStatus}
                                                onChange={() =>
                                                    handleToggleActive(host._id, host.activeStatus ?? false)
                                                }
                                            />
                                            <div
                                                className={`w-10 h-5 font-poppins rounded-full transition-colors duration-300 ${
                                                    host.activeStatus ? "bg-[#CF8E00]" : "bg-gray-300"
                                                }`}
                                            >
                                                <div
                                                    className={`h-5 w-5 bg-white font-poppins rounded-full shadow transform transition-transform ${
                                                        host.activeStatus ? "translate-x-5" : "translate-x-0"
                                                    }`}
                                                />
                                            </div>
                                        </label>
                                    </td>
                                    <td className="border p-2">
                                        {host.createdAt
                                            ? new Date(host.createdAt).toLocaleDateString()
                                            : "--"}
                                    </td>
                                    <td className="border p-2">
                                        <div className="flex font-poppins justify-center gap-2">
                                            <Eye
                                                className="text-green-600 font-poppins cursor-pointer"
                                                size={16}
                                                onClick={() => handleOpenModal(host, true)}
                                            />
                                            <Pencil
                                                className="text-blue-600 font-poppins cursor-pointer"
                                                size={16}
                                                onClick={() => handleOpenModal(host)}
                                            />
                                            <Trash2
                                                className={`cursor-pointer ${
                                                    deletingId === host._id
                                                        ? "text-gray-400 animate-pulse"
                                                        : "text-red-500"
                                                }`}
                                                size={16}
                                                onClick={() => setConfirmDeleteId(host._id)}
                                            />
                                        </div>
                                    </td>
                                </tr>
                            ))}
                            </tbody>
                        </table>

                        {/* Pagination */}
                        {totalPages > 1 && (
                            <div className="flex justify-center font-poppins items-center gap-2 mt-4">
                                <button
                                    className="px-3 py-1 bg-gray-200 font-poppins rounded disabled:opacity-50"
                                    disabled={currentPage === 1}
                                    onClick={() => fetchHosts(currentPage - 1)}
                                >
                                    Prev
                                </button>
                                {[...Array(totalPages)].map((_, idx) => (
                                    <button
                                        key={idx}
                                        className={`px-3 py-1 rounded ${
                                            currentPage === idx + 1
                                                ? "bg-yellow-500 text-white"
                                                : "bg-gray-100"
                                        }`}
                                        onClick={() => fetchHosts(idx + 1)}
                                    >
                                        {idx + 1}
                                    </button>
                                ))}
                                <button
                                    className="px-3 py-1 bg-gray-200 font-poppins rounded disabled:opacity-50"
                                    disabled={currentPage === totalPages}
                                    onClick={() => fetchHosts(currentPage + 1)}
                                >
                                    Next
                                </button>
                            </div>
                        )}
                    </>
                )}

                {modalOpen && (
                    <HostFormModal
                        host={selectedHost}
                        onClose={() => setModalOpen(false)}
                        onSave={handleSave}
                        viewOnly={viewOnly}
                    />
                )}

                {confirmDeleteId && (
                    <ConfirmDeleteModal
                        isOpen={true}
                        onConfirm={() => handleDelete(confirmDeleteId)}
                        onCancel={() => setConfirmDeleteId(null)}
                        title="Are you sure to delete?"
                        message="This host will be permanently removed from the system."
                    />
                )}
            </div>
        </div>
    );
}
