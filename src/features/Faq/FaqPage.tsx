import { useEffect, useState } from "react";
import { Eye, Pencil, Trash2, Plus } from "lucide-react";
import FAQFormModal, { type FAQ } from "../../components/FAQ/FAQFormModal";
import FAQViewModal from "../../components/FAQ/FAQViewModal";
import Topbar from "../../components/Topbar";
import { faqService } from "../../Services/faqService.ts";
import { toastSuccess, toastError } from "../../utils/toastUtils.ts";

export default function FAQPage() {
    const [faqs, setFaqs] = useState<FAQ[]>([]);
    const [modalOpen, setModalOpen] = useState(false);
    const [viewFAQ, setViewFAQ] = useState<FAQ | null>(null);
    const [editIndex, setEditIndex] = useState<number | null>(null);
    const [form, setForm] = useState<FAQ>({ question: "", answer: "", activeStatus: true });

    // New state for delete confirmation modal
    const [deleteIndex, setDeleteIndex] = useState<number | null>(null);

    useEffect(() => {
        loadFAQs();
    }, []);

    const loadFAQs = async () => {
        try {
            const res = await faqService.getAllFAQs();
            if (res?.success) {
                setFaqs(res.data);
            } else {
                setFaqs([]);
                toastError("Failed to load FAQs");
            }
        } catch (error) {
            console.error("Failed to load FAQs:", error);
            toastError("Something went wrong while loading FAQs");
        }
    };

    const openAddModal = () => {
        setForm({ question: "", answer: "", activeStatus: true });
        setEditIndex(null);
        setModalOpen(true);
    };

    const openEditModal = (index: number) => {
        setForm(faqs[index]);
        setEditIndex(index);
        setModalOpen(true);
    };

    const handleSave = async () => {
        if (!form.question.trim() || !form.answer.trim()) {
            toastError("Question and Answer are required");
            return;
        }

        try {
            if (editIndex !== null) {
                const faqToUpdate = faqs[editIndex];
                if (!faqToUpdate._id) {
                    toastError("Invalid FAQ ID");
                    return;
                }
                const res = await faqService.updateFAQ(faqToUpdate._id, form);
                if (res?.success) {
                    await loadFAQs();
                    toastSuccess("FAQ updated successfully");
                } else {
                    toastError("Failed to update FAQ");
                }
            } else {
                const res = await faqService.createFAQ(form);
                if (res?.success) {
                    await loadFAQs();
                    toastSuccess("FAQ created successfully");
                } else {
                    toastError("Failed to create FAQ");
                }
            }
            setModalOpen(false);
        } catch (error) {
            console.error("Save failed:", error);
            toastError("Something went wrong while saving FAQ");
        }
    };

    // Replace handleDelete with requestDelete to open modal
    const requestDelete = (index: number) => {
        setDeleteIndex(index);
    };

    // Confirm deletion after user clicks delete in modal
    const confirmDelete = async () => {
        if (deleteIndex === null) return;

        try {
            const faqToDelete = faqs[deleteIndex];
            if (!faqToDelete._id) {
                toastError("Invalid FAQ ID");
                setDeleteIndex(null);
                return;
            }

            const res = await faqService.deleteFAQ(faqToDelete._id);
            if (res.success) {
                await loadFAQs();
                toastSuccess("FAQ deleted successfully");
            } else {
                toastError("Failed to delete FAQ");
            }
        } catch (error) {
            console.error("Delete FAQ error:", error);
            toastError("Something went wrong while deleting FAQ");
        }
        setDeleteIndex(null);
    };

    const toggleStatus = async (index: number) => {
        try {
            const faq = faqs[index];
            if (!faq._id) {
                toastError("Invalid FAQ ID");
                return;
            }
            const res = await faqService.toggleFAQStatus(faq._id);
            if (res?.success) {
                const updatedFaqs = [...faqs];
                updatedFaqs[index] = res.data;
                setFaqs(updatedFaqs);
                toastSuccess("FAQ status update");
            } else {
                toastError("Failed to update status");
            }
        } catch (error) {
            console.error("Error updating status:", error);
            toastError("Something went wrong");
        }
    };

    // Confirmation modal component
    function ConfirmDeleteModal({
                                    isOpen,
                                    onConfirm,
                                    onCancel,
                                }: {
        isOpen: boolean;
        onConfirm: () => void;
        onCancel: () => void;
    }) {
        if (!isOpen) return null;
        return (
            <div className="fixed inset-0 bg-black bg-opacity-30 flex items-center justify-center z-50">
                <div className="bg-white p-6 rounded shadow-lg max-w-sm w-full text-center">
                    <h3 className="mb-4 text-lg font-semibold font-poppins">Are you sure you want to delete this FAQ?</h3>
                    <div className="flex justify-center gap-4">
                        <button
                            onClick={onConfirm}
                            className="px-4 py-2 bg-red-600 text-white font-poppins rounded hover:bg-red-700"
                        >
                            Delete
                        </button>
                        <button
                            onClick={onCancel}
                            className="px-4 py-2 border font-poppins rounded hover:bg-gray-100"
                        >
                            Cancel
                        </button>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="p-6">
            <Topbar showExport={false} showFilter={false} />

            <div className="p-6 min-h-screen bg-gray-50">
                <div className="flex justify-between items-center mb-6">
                    <h1 className="text-2xl font-poppins font-bold text-gray-800">FAQ Management</h1>
                    <button
                        onClick={openAddModal}
                        className="px-4 font-poppins py-2 flex items-center gap-2 rounded bg-[#CF8E00] text-white hover:bg-[#CF9E00] transition"
                    >
                        <Plus size={16} /> Add FAQ
                    </button>
                </div>

                <div className="overflow-x-auto rounded-xl bg-white shadow border">
                    <table className="min-w-full table-auto text-sm">
                        <thead className="bg-gray-100 text-gray-800">
                        <tr>
                            <th className="p-3 text-left font-poppins w-12">#</th>
                            <th className="p-3 text-left font-poppins max-w-[300px]">Question</th>
                            <th className="p-3 text-left font-poppins max-w-[400px]">Answer</th>
                            <th className="p-3 text-center font-poppins w-28">Status</th>
                            <th className="p-3 text-center font-poppins w-32">Actions</th>
                        </tr>
                        </thead>
                        <tbody>
                        {faqs.map((faq, index) => (
                            <tr
                                key={index}
                                className={`${index % 2 === 0 ? "bg-white" : "bg-gray-50"} border-t hover:bg-gray-100 transition`}
                            >
                                <td className="p-3 font-medium font-poppins text-gray-700">{index + 1}</td>
                                <td className="p-3 max-w-[300px]">
                                    <p className="line-clamp-2 font-poppins text-gray-800">{faq.question}</p>
                                </td>
                                <td className="p-3 max-w-[400px]">
                                    <p className="line-clamp-2 font-poppins text-gray-700">{faq.answer}</p>
                                </td>
                                <td className="p-3 text-center">
                                    <label className="inline-flex font-poppins items-center cursor-pointer">
                                        <input
                                            type="checkbox"
                                            checked={faq.activeStatus}
                                            onChange={() => toggleStatus(index)}
                                            className="sr-only font-poppins peer"
                                        />
                                        <div className="w-11 h-6 font-poppins bg-gray-300 rounded-full peer-checked:bg-green-500 relative after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:after:translate-x-full"></div>
                                    </label>
                                </td>
                                <td className="p-3 text-center font-poppins">
                                    <div className="flex justify-center font-poppins gap-3">
                                        <button onClick={() => setViewFAQ(faq)} className=" font-poppins text-green-600 hover:text-green-800">
                                            <Eye size={16} />
                                        </button>
                                        <button onClick={() => openEditModal(index)} className="text-blue-600 font-poppins hover:text-blue-800">
                                            <Pencil size={16} />
                                        </button>
                                        <button onClick={() => requestDelete(index)} className="text-red-600 font-poppins hover:text-red-800">
                                            <Trash2 size={16} />
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                        {faqs.length === 0 && (
                            <tr>
                                <td colSpan={5} className="py-8 font-poppins text-center text-gray-400 font-semibold">
                                    No FAQs available.
                                </td>
                            </tr>
                        )}
                        </tbody>
                    </table>
                </div>

                <FAQFormModal
                    isOpen={modalOpen}
                    onClose={() => setModalOpen(false)}
                    onSave={handleSave}
                    form={form}
                    setForm={setForm}
                    editMode={editIndex !== null}
                />

                <FAQViewModal faq={viewFAQ} onClose={() => setViewFAQ(null)} />

                {/* Confirm Delete Modal */}
                <ConfirmDeleteModal
                    isOpen={deleteIndex !== null}
                    onConfirm={confirmDelete}
                    onCancel={() => setDeleteIndex(null)}
                />
            </div>
        </div>
    );
}
