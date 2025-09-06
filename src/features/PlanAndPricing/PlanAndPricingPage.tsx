import { useState, useEffect } from "react";
import { Eye, Pencil, Plus, Trash2 } from "lucide-react";
import PlanModal from "../../components/Planandpricing/PlanModal";
import ViewPlanModal from "../../components/Planandpricing/ViewPModal";
import Topbar from "../../components/Topbar";
import { PlanServices } from "../../Services/PlanServices";
import { toastSuccess, toastError } from "../../utils/toastUtils";

interface Plan {
    id?: string;
    name: string;
    monthlyPrice: string;
    yearlyPrice: string;
    freeDuration: string;
    staticFeatures: string[];
    subFeatures: string[];
}

export default function PlanAndPricingPage() {
    const [plans, setPlans] = useState<Plan[]>([]);
    const [modalOpen, setModalOpen] = useState(false);
    const [viewModalOpen, setViewModalOpen] = useState(false);
    const [editIndex, setEditIndex] = useState<number | null>(null);
    const [selectedPlan, setSelectedPlan] = useState<Plan | null>(null);
    const [form, setForm] = useState<Plan>({
        id: undefined,
        name: "",
        monthlyPrice: "",
        yearlyPrice: "",
        freeDuration: "",
        staticFeatures: [],
        subFeatures: [],
    });
    const [featureInput, setFeatureInput] = useState("");
    const [featureType, setFeatureType] = useState<"static" | "sub">("static");

    const [deleteIndex, setDeleteIndex] = useState<number | null>(null); // delete modal state
    const isMaxPlansReached = plans.length >= 3;

    const normalizePlan = (plan: any): Plan => ({
        ...plan,
        id: plan.id ?? plan._id,
    });

    const normalizePlans = (plansFromAPI: any[]): Plan[] => {
        return plansFromAPI.map(normalizePlan);
    };

    useEffect(() => {
        const fetchPlans = async () => {
            try {
                const data = await PlanServices.getAllPlans();
                const normalized = normalizePlans(data);
                setPlans(normalized);
            } catch (error) {
                console.error("Error fetching plans:", error);
                toastError("Failed to fetch plans.");
            }
        };
        fetchPlans();
    }, []);

    const resetForm = () => {
        setForm({
            id: undefined,
            name: "",
            monthlyPrice: "",
            yearlyPrice: "",
            freeDuration: "",
            staticFeatures: [],
            subFeatures: [],
        });
        setFeatureInput("");
        setEditIndex(null);
    };

    const openAddModal = () => {
        resetForm();
        setModalOpen(true);
    };

    const openEditModal = (index: number) => {
        const planToEdit = plans[index];
        setForm({
            ...planToEdit,
            id: planToEdit.id ?? (planToEdit as any)._id,
        });
        setEditIndex(index);
        setModalOpen(true);
    };

    const openViewModal = (plan: Plan) => {
        setSelectedPlan(plan);
        setViewModalOpen(true);
    };

    const requestDelete = (index: number) => {
        setDeleteIndex(index);
    };

    const confirmDelete = async () => {
        if (deleteIndex === null) return;

        const planToDelete = plans[deleteIndex];
        if (!planToDelete?.id) {
            toastError("Cannot delete: Missing plan ID.");
            setDeleteIndex(null);
            return;
        }

        try {
            await PlanServices.deletePlan(planToDelete.id);
            setPlans((prev) => prev.filter((_, i) => i !== deleteIndex));
            toastSuccess("Plan deleted successfully.");
        } catch (error: any) {
            console.error("Delete failed:", error);
            toastError(error?.response?.data?.message || "Failed to delete plan.");
        }

        setDeleteIndex(null);
    };

    const handleSave = async () => {
        try {
            if (editIndex !== null) {
                if (!form.id) {
                    toastError("Plan ID missing, cannot update.");
                    return;
                }
                const { id: _ignore, ...planData } = form;
                const updatedPlan = await PlanServices.updatePlan(form.id, planData);
                const normalizedPlan = normalizePlan(updatedPlan);
                setPlans((prev) => {
                    const copy = [...prev];
                    copy[editIndex] = normalizedPlan;
                    return copy;
                });
                toastSuccess("Plan updated successfully.");
            } else {
                const createdPlan = await PlanServices.createPlan(form);
                const normalizedPlan = normalizePlan(createdPlan);
                setPlans((prev) => [...prev, normalizedPlan]);
                toastSuccess("Plan created successfully.");
            }
            setModalOpen(false);
            resetForm();
        } catch (error) {
            console.error("Save error:", error);
            toastError("Save failed.");
        }
    };

    const handleFeatureAdd = () => {
        if (!featureInput.trim()) return;
        if (featureType === "static") {
            setForm((prev) => ({
                ...prev,
                staticFeatures: [...prev.staticFeatures, featureInput.trim()],
            }));
        } else {
            setForm((prev) => ({
                ...prev,
                subFeatures: [...prev.subFeatures, featureInput.trim()],
            }));
        }
        setFeatureInput("");
    };

    return (
        <div className="p-6">
            <Topbar showExport={false} showFilter={false} />
            <div className="p-6 font-poppins min-h-screen bg-gray-50">
                <div className="flex justify-between items-center mb-6">
                    <h1 className="text-2xl font-bold">Plans & Pricing</h1>
                    <button
                        onClick={openAddModal}
                        disabled={isMaxPlansReached}
                        className={`px-4 py-2 rounded flex items-center gap-1 ${
                            isMaxPlansReached
                                ? "bg-gray-300 text-gray-500 cursor-not-allowed"
                                : "bg-[#CF8E00] text-white hover:bg-[#CF9E00]"
                        }`}
                    >
                        <Plus size={16} /> Add Plan
                    </button>
                </div>

                <div className="overflow-x-auto rounded-xl bg-white shadow border">
                    <table className="min-w-full table-auto text-sm">
                        <thead className="bg-gray-100 text-gray-800">
                        <tr>
                            <th className="p-3 text-left">Plan Name</th>
                            <th className="p-3 text-left">Monthly</th>
                            <th className="p-3 text-left">Yearly</th>
                            <th className="p-3 text-left">Free (Days)</th>
                            <th className="p-3 text-left">Static Features</th>
                            <th className="p-3 text-left">Sub Features</th>
                            <th className="p-3 text-center">Actions</th>
                        </tr>
                        </thead>
                        <tbody>
                        {plans.map((plan, index) => (
                            <tr
                                key={plan.id ?? index}
                                className={`${
                                    index % 2 === 0 ? "bg-white" : "bg-gray-50"
                                } border-t hover:bg-gray-100`}
                            >
                                <td className="p-3 font-medium">{plan.name}</td>
                                <td className="p-3">LKR {plan.monthlyPrice}</td>
                                <td className="p-3">LKR {plan.yearlyPrice}</td>
                                <td className="p-3">{plan.freeDuration} days</td>
                                <td className="p-3 max-w-[150px]">
                                    <div className="line-clamp-2 text-gray-700">
                                        {plan.staticFeatures.join(", ")}
                                    </div>
                                </td>
                                <td className="p-3 max-w-[150px]">
                                    <div className="line-clamp-2 text-gray-700">
                                        {plan.subFeatures.join(", ")}
                                    </div>
                                </td>
                                <td className="p-3 text-center">
                                    <div className="flex justify-center gap-3">
                                        <button onClick={() => openViewModal(plan)}>
                                            <Eye className="text-green-600" size={16} />
                                        </button>
                                        <button onClick={() => openEditModal(index)}>
                                            <Pencil className="text-blue-600" size={16} />
                                        </button>
                                        <button onClick={() => requestDelete(index)}>
                                            <Trash2 className="text-red-500" size={16} />
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                        </tbody>
                    </table>
                </div>

                <PlanModal
                    isOpen={modalOpen}
                    onClose={() => setModalOpen(false)}
                    onSave={handleSave}
                    form={form}
                    setForm={setForm}
                    editIndex={editIndex}
                    featureType={featureType}
                    setFeatureType={setFeatureType}
                    featureInput={featureInput}
                    setFeatureInput={setFeatureInput}
                    handleFeatureAdd={handleFeatureAdd}
                />

                <ViewPlanModal
                    isOpen={viewModalOpen}
                    onClose={() => setViewModalOpen(false)}
                    plan={selectedPlan}
                />

                {/* Delete Confirmation Modal */}
                {deleteIndex !== null && (
                    <div className="fixed inset-0 bg-black bg-opacity-30 flex items-center justify-center z-50">
                        <div className="bg-white p-6 rounded shadow-lg max-w-sm w-full text-center">
                            <h3 className="mb-4 text-lg font-semibold font-poppins">Are you sure you want to delete this plan?</h3>
                            <div className="flex justify-center gap-4">
                                <button
                                    onClick={confirmDelete}
                                    className="px-4 py-2 bg-red-600 text-white font-poppins rounded hover:bg-red-700"
                                >
                                    Delete
                                </button>
                                <button
                                    onClick={() => setDeleteIndex(null)}
                                    className="px-4 py-2 border font-poppins rounded hover:bg-gray-100"
                                >
                                    Cancel
                                </button>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}
