import type { Dispatch, SetStateAction } from "react";

interface Plan {
    id?: string;
    name: string;
    monthlyPrice: string;
    yearlyPrice: string;
    freeDuration: string;
    staticFeatures: string[];
    subFeatures: string[];
}

interface Props {
    form: Plan;
    setForm: Dispatch<SetStateAction<Plan>>;
    isOpen: boolean;
    onClose: () => void;
    onSave: () => void;
    editIndex: number | null;
    featureType: "static" | "sub";
    setFeatureType: Dispatch<SetStateAction<"static" | "sub">>;
    featureInput: string;
    setFeatureInput: Dispatch<SetStateAction<string>>;
    handleFeatureAdd: () => void;
}

export default function PlanModal({
                                      form,
                                      setForm,
                                      isOpen,
                                      onClose,
                                      onSave,
                                      editIndex,
                                      featureType,
                                      setFeatureType,
                                      featureInput,
                                      setFeatureInput,
                                      handleFeatureAdd,
                                  }: Props) {
    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 bg-black/50 flex justify-center items-center z-50">
            <div className="bg-white w-full max-w-lg rounded-xl shadow-lg text-sm max-h-[90vh] flex flex-col">
                {/* Header */}
                <div className="sticky top-0 bg-white z-10 px-6 pt-6 pb-3 border-b rounded-t-xl">
                    <h2 className="text-lg font-poppins font-bold">{editIndex !== null ? "Edit Plan" : "Add Plan"}</h2>
                </div>

                {/* Scrollable Body */}
                <div className="px-6 py-4 font-poppins overflow-y-auto flex-1 space-y-4">
                    <input
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        placeholder="Plan Name"
                        className="w-full border font-poppins p-2 rounded"
                    />
                    <input
                        value={form.monthlyPrice}
                        onChange={(e) => setForm({ ...form, monthlyPrice: e.target.value })}
                        placeholder="Monthly Price"
                        className="w-full font-poppins border p-2 rounded"
                    />
                    <input
                        value={form.yearlyPrice}
                        onChange={(e) => setForm({ ...form, yearlyPrice: e.target.value })}
                        placeholder="Yearly Price"
                        className="w-full font-poppins border p-2 rounded"
                    />
                    <input
                        value={form.freeDuration}
                        onChange={(e) => setForm({ ...form, freeDuration: e.target.value })}
                        placeholder="Free Plan Duration (days)"
                        className="w-full font-poppins border p-2 rounded"
                    />

                    <div className="flex gap-2 font-poppins items-center">
                        <select
                            value={featureType}
                            onChange={(e) => setFeatureType(e.target.value as "static" | "sub")}
                            className="border p-2 rounded"
                        >
                            <option value="static">Static</option>
                            <option value="sub">Sub</option>
                        </select>

                        {featureType === "static" ? (
                            <select
                                value={featureInput}
                                onChange={(e) => setFeatureInput(e.target.value)}
                                className="flex-1 border p-2 rounded"
                            >
                                <option value="">Select Feature</option>
                                <option value="Doctor System">Doctor System</option>
                                <option value="Pharmacy System">Pharmacy System</option>
                                <option value="Patient System">Patient System</option>
                                <option value="Front Desk">Front Desk</option>
                            </select>
                        ) : (
                            <input
                                value={featureInput}
                                onChange={(e) => setFeatureInput(e.target.value)}
                                placeholder="Sub Feature"
                                className="flex-1 border p-2 rounded"
                            />
                        )}

                        <button
                            onClick={handleFeatureAdd}
                            className="bg-[#CF8E00] font-poppins text-white px-3 py-1 rounded hover:bg-[#CF9E00]"
                        >
                            Add
                        </button>
                    </div>

                    <div>
                        <p className="font-semibold font-poppins">Static Features:</p>
                        <ul className="list-disc pl-6 text-gray-700 max-h-32 overflow-auto">
                            {form.staticFeatures.map((f, i) => (
                                <li key={i}>{f}</li>
                            ))}
                        </ul>
                        <p className="font-semibold font-poppins mt-2">Sub Features:</p>
                        <ul className="list-disc pl-6 text-gray-700 max-h-32 overflow-auto">
                            {form.subFeatures.map((f, i) => (
                                <li key={i}>{f}</li>
                            ))}
                        </ul>
                    </div>
                </div>

                {/* Footer */}
                <div className="sticky bottom-0 bg-white px-6 py-4 border-t rounded-b-xl flex justify-end gap-2">
                    <button onClick={onClose} className="px-4 py-2 font-poppins bg-gray-200 rounded hover:bg-gray-300">
                        Cancel
                    </button>
                    <button onClick={onSave} className="px-4 py-2 font-poppins bg-[#CF8E00] text-white rounded hover:bg-[#CF9E00]">
                        Save
                    </button>
                </div>
            </div>
        </div>
    );
}
