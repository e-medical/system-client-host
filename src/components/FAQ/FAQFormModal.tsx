import React, { useState } from "react";
import { faqSchema } from "../../Validation/faqSchema.ts"; // Adjust path if needed
import type {ZodIssue} from "zod";

export interface FAQ {
    _id?: string;
    question: string;
    answer: string;
    activeStatus: boolean;
}

interface Props {
    isOpen: boolean;
    onClose: () => void;
    onSave: () => void;
    form: FAQ;
    setForm: React.Dispatch<React.SetStateAction<FAQ>>;
    editMode: boolean;
}

export default function FAQFormModal({
                                         isOpen,
                                         onClose,
                                         onSave,
                                         form,
                                         setForm,
                                         editMode,
                                     }: Props) {
    const [errors, setErrors] = useState<Partial<Record<keyof FAQ, string>>>({});

    if (!isOpen) return null;

    const handleSave = () => {
        const result = faqSchema.safeParse(form);
        if (!result.success) {
            const { error } = result;
            const fieldErrors: Partial<Record<keyof FAQ, string>> = {};

            error.issues.forEach((issue: ZodIssue) => {
                if (issue.path.length > 0) {
                    const key = issue.path[0] as keyof FAQ;
                    fieldErrors[key] = issue.message;
                }
            });

            setErrors(fieldErrors);
            return;
        }

        setErrors({});
        onSave();
    };

    return (
        <div className="fixed inset-0 z-50 bg-black bg-opacity-60 flex items-center justify-center p-4">
            <div className="bg-white w-full max-w-md p-6 rounded-xl shadow-lg relative">
                <h2 className="text-xl font-poppins font-bold mb-4 text-gray-800">
                    {editMode ? "Edit FAQ" : "Add FAQ"}
                </h2>
                <button
                    onClick={onClose}
                    className="absolute top-4 right-4 text-gray-500 hover:text-gray-800 text-xl"
                    aria-label="Close modal"
                >
                    &times;
                </button>

                <div className="space-y-4 font-poppins">
                    <div>
                        <label className="block font-poppins text-sm font-medium text-gray-700">
                            Question
                        </label>
                        <input
                            type="text"
                            className={`mt-1 w-full font-poppins border rounded px-3 py-2  focus:outline-none focus:border-[#CF8E00] focus:ring-[0.5]      ${
                                errors.question ? "border-red-500" : ""
                            }`}
                            value={form.question}
                            onChange={(e) => setForm({ ...form, question: e.target.value })}
                        />
                        {errors.question && (
                            <p className="text-red-600 font-poppins text-sm mt-1">{errors.question}</p>
                        )}
                    </div>

                    <div>
                        <label className="block font-poppins text-sm font-medium text-gray-700">
                            Answer
                        </label>
                        <textarea
                            className={`mt-1 w-full font-poppins border rounded px-3 py-2 focus:outline-none focus:border-[#CF8E00] focus:ring-[0.5]  ${
                                errors.answer ? "border-red-500" : ""
                            }`}
                            rows={4}
                            value={form.answer}
                            onChange={(e) => setForm({ ...form, answer: e.target.value })}
                        />
                        {errors.answer && (
                            <p className="text-red-600 font-poppins text-sm mt-1">{errors.answer}</p>
                        )}
                    </div>

                    <div>
                        <label className="block text-sm font-poppins font-medium text-gray-700">
                            Status
                        </label>
                        <div className="mt-1 font-poppins">
              <span
                  className={`inline-block px-2 py-1 font-poppins text-sm rounded-full ${
                      form.activeStatus
                          ? "bg-green-100 text-green-700"
                          : "bg-red-100 text-red-700"
                  }`}
              >
                {form.activeStatus ? "Active" : "Inactive"}
              </span>
                        </div>
                    </div>

                    <div className="flex justify-end space-x-3 font-poppins">
                        <button
                            onClick={onClose}
                            className="px-4 py-2 border font-poppins rounded hover:bg-gray-100"
                        >
                            Cancel
                        </button>
                        <button
                            onClick={handleSave}
                            className="px-4 py-2 rounded font-poppins bg-[#CF8E00] text-white hover:bg-[#CF9E00]"
                        >
                            {editMode ? "Update" : "Save"}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
