import { useState, useEffect } from "react";
import { X } from "lucide-react";
import type { HostType } from "../../features/Admin/AdminPage";
import { HostService } from "../../Services/HostService";
import { toastError, toastSuccess } from "../../utils/toastUtils";

interface Props {
    host: HostType | null;
    onClose: () => void;
    onSave: (host: HostType) => void;
    viewOnly?: boolean;
}

export default function HostFormModal({
                                          host,
                                          onClose,
                                          onSave,
                                          viewOnly = false,
                                      }: Props) {
    const [form, setForm] = useState<HostType>({
        _id: "",
        activeStatus: false,
        createdAt: "",
        isActive: false,
        roles: [],
        userEmail: "",
        firstName: "",
        lastName: "",
    });

    const [errors, setErrors] = useState<{ [key: string]: string }>({});
    const [submitted, setSubmitted] = useState(false);
    const isUpdate = !!host && !viewOnly;

    useEffect(() => {
        if (host) setForm(host);
    }, [host]);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value, type, checked } = e.target;
        setForm((prev) => ({
            ...prev,
            [name]: type === "checkbox" ? checked : value,
        }));

        setErrors((prev) => ({ ...prev, [name]: "" }));
    };

    const validate = (): boolean => {
        const newErrors: { [key: string]: string } = {};

        if (!(form.firstName ?? "").trim()) {
            newErrors.firstName = "First Name is required";
        }

        if (!(form.lastName ?? "").trim()) {
            newErrors.lastName = "Last Name is required";
        }

        const email = form.userEmail ?? "";
        if (!email.trim()) {
            newErrors.userEmail = "Email is required";
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            newErrors.userEmail = "Email format is invalid";
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = async () => {
        setSubmitted(true);
        if (!validate()) return;

        try {
            let response;
            if (isUpdate && form._id) {
                response = await HostService.updateHost(form._id, form);
                toastSuccess("Successfully Host Updated!");
                onSave(response);
            } else {
                response = await HostService.createHosts(form);
                toastSuccess("Successfully Host Created!");
                onSave(response.data);
            }
            onClose();
        } catch (error: any) {
            let errorMessage = "An error occurred.";
            if (error?.response?.data?.message) errorMessage = error.response.data.message;
            else if (error?.message) errorMessage = error.message;
            toastError(errorMessage);
        }
    };

    const showError = (field: string) => submitted && errors[field];

    return (
        <div className="fixed inset-0 bg-black/30 flex items-center justify-center z-50">
            <div className="bg-white w-full max-w-2xl p-6 rounded-lg relative shadow-lg">
                <button onClick={onClose} className="absolute top-2 right-2 font-poppins text-gray-600">
                    <X />
                </button>

                <h2 className="text-xl font-poppins font-semibold mb-4 text-center">
                    {viewOnly ? "View Host" : isUpdate ? "Update Host" : "Create Host"}
                </h2>

                <div className="grid font-poppins grid-cols-2 gap-4">
                    {/* First Name */}
                    <div>
                        <input
                            type="text"
                            name="firstName"
                            value={form.firstName ?? ""}
                            onChange={handleChange}
                            disabled={viewOnly}
                            placeholder="First Name"
                            className={`border p-2 font-poppins rounded w-full focus:outline-none ${
                                showError("firstName") ? "border-red-500" : "focus:border-[#CF8E00]"
                            }`}
                        />
                        {showError("firstName") && (
                            <p className="text-red-500 font-poppins text-sm mt-1">{errors.firstName}</p>
                        )}
                    </div>

                    {/* Last Name */}
                    <div>
                        <input
                            type="text"
                            name="lastName"
                            value={form.lastName ?? ""}
                            onChange={handleChange}
                            disabled={viewOnly}
                            placeholder="Last Name"
                            className={`border p-2 font-poppins rounded w-full focus:outline-none ${
                                showError("lastName") ? "border-red-500" : "focus:border-[#CF8E00]"
                            }`}
                        />
                        {showError("lastName") && (
                            <p className="text-red-500 font-poppins text-sm mt-1">{errors.lastName}</p>
                        )}
                    </div>

                    {/* Email */}
                    <div className="col-span-2">
                        <input
                            type="text"
                            name="userEmail"
                            value={form.userEmail ?? ""}
                            onChange={handleChange}
                            disabled={viewOnly}
                            placeholder="Email"
                            className={`border p-2 font-poppins rounded w-full focus:outline-none ${
                                showError("userEmail") ? "border-red-500" : "focus:border-[#CF8E00]"
                            }`}
                        />
                        {showError("userEmail") && (
                            <p className="text-red-500 font-poppins text-sm mt-1">{errors.userEmail}</p>
                        )}
                    </div>
                </div>

                {!viewOnly && (
                    <button
                        onClick={handleSubmit}
                        className="mt-6 bg-[#CF8E00] font-poppins hover:bg-yellow-600 text-white w-full py-2 rounded"
                    >
                        {isUpdate ? "Update" : "Create"}
                    </button>
                )}
            </div>
        </div>
    );
}
