import { useState, useEffect } from "react";
import { X } from "lucide-react";
import type {ClientType} from "../../types/client.ts";

interface Props {
    client: ClientType;
    onClose: () => void;
    onUpdate: (client: ClientType) => void;
}

type EditableClientType = ClientType & {
    firstName: string;
    secondName: string;
};


const STATIC_FEATURES = ["Patient System", "Frontdesk System"];

export default function ClientDetailsUpdateModal({
                                                     client,
                                                     onClose,
                                                     onUpdate,
                                                 }: Props) {
    const [editableClient, setEditableClient] = useState<EditableClientType>({
        ...client,
        firstName: client.name.split(" ")[0] || "",
        secondName: client.name.split(" ").slice(1).join(" ") || "",
    });

    const [packageOptions, setPackageOptions] = useState<{ name: string; price: number }[]>([]);

    const [toggledFeatures, setToggledFeatures] = useState<boolean[]>(
        client.features.map(() => false)
    );

    useEffect(() => {
        setEditableClient({
            ...client,
            firstName: client.name.split(" ")[0] || "",
            secondName: client.name.split(" ").slice(1).join(" ") || "",
        });
        setToggledFeatures(client.features.map(() => false));

        // Set package options dynamically from client package info
        if (client.package && client.price) {
            setPackageOptions([{ name: client.package, price: client.price }]);
        } else {
            setPackageOptions([]);
        }
    }, [client]);

    const calculatePrice = (
        pkgName: string,
        features: { price: number; name: string; active: boolean }[]
    ) => {
        const base = packageOptions.find((p) => p.name === pkgName)?.price || 0;
        const extra = features
            .filter((f) => f.active)
            .reduce((sum, f) => sum + (f.price || 0), 0);
        return base + extra;
    };

    const handleChange = (
        e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
    ) => {
        const { name, value } = e.target;
        setEditableClient((prev) => {
            const updated = {
                ...prev,
                [name]: value,
            };
            if (name === "firstName" || name === "secondName") {
                updated.name = `${updated.firstName || ""} ${updated.secondName || ""}`.trim();
            }
            return updated;
        });
    };

    const handlePackageChange = (pkgName: string) => {
        const newPrice = calculatePrice(pkgName, editableClient.features);
        setEditableClient((prev) => ({
            ...prev,
            package: pkgName,
            price: newPrice,
        }));
    };

    const toggleFeature = (index: number) => {
        const newFeatures = [...editableClient.features];
        const toggled = [...toggledFeatures];

        newFeatures[index].active = !newFeatures[index].active;
        toggled[index] = newFeatures[index].active;

        if (!newFeatures[index].active) {
            newFeatures[index].price = 0;
        }

        const newPrice = calculatePrice(editableClient.package, newFeatures);
        setEditableClient((prev) => ({
            ...prev,
            features: newFeatures,
            price: newPrice,
        }));
        setToggledFeatures(toggled);
    };

    const handleUpdateClick = () => {
        const updatedClient: ClientType = {
            ...editableClient,
            name: `${editableClient.firstName} ${editableClient.secondName}`.trim(),
        };
        onUpdate(updatedClient);
    };

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto shadow-xl relative">
                <div className="sticky top-0 bg-white flex justify-between items-center p-4 border-b z-10">
                    <h2 className="text-xl font-poppins font-semibold">Edit Client Details</h2>
                    <button onClick={onClose} className="text-gray-600 font-poppins hover:text-gray-800">
                        <X size={24} />
                    </button>
                </div>

                <div className="p-6 space-y-6">
                    <div className="grid font-poppins grid-cols-2 gap-4">
                        {[
                            { label: "Client First Name", name: "firstName", type: "text" },
                            { label: "Client Second Name", name: "secondName", type: "text" },
                            { label: "Email", name: "email", type: "email" },
                            { label: "Contact", name: "contact", type: "text" },
                            { label: "Address", name: "address", type: "text" },
                            { label: "Date", name: "date", type: "date" },
                            { label: "Next Billing Date", name: "nextBilling", type: "date" },
                        ].map((field, i) => (
                            <div key={i}>
                                <label className="block font-semibold mb-1">{field.label}</label>
                                <input
                                    type={field.type}
                                    name={field.name}
                                    value={(editableClient as any)[field.name] || ""}
                                    onChange={handleChange}
                                    className="border rounded px-3 py-2 w-full focus:outline-none focus:border-[#CF8E00]"
                                />
                            </div>
                        ))}

                        <div>
                            <label className="block font-semibold mb-1">Price (LKR)</label>
                            <input
                                type="number"
                                name="price"
                                value={editableClient.price}
                                readOnly
                                className="border rounded px-3 py-2 w-full bg-gray-100 cursor-not-allowed"
                            />
                            <small className="text-gray-500 font-poppins text-xs">
                                Auto-calculated from package & features
                            </small>
                        </div>
                    </div>

                    {/* Package Selection */}
                    <div>
                        <h3 className="font-semibold font-poppins mb-3">Package Details</h3>
                        <div className="flex gap-4">
                            {packageOptions.length === 0 && (
                                <p className="text-gray-500 italic">No package options available</p>
                            )}
                            {packageOptions.map((pkg) => {
                                const isActive = editableClient.package === pkg.name;
                                return (
                                    <div
                                        key={pkg.name}
                                        onClick={() => handlePackageChange(pkg.name)}
                                        className={`border rounded p-4 flex-1 cursor-pointer ${
                                            isActive ? "border-[#CF8E00] bg-orange-50" : "border-gray-300"
                                        }`}
                                    >
                                        <div className="flex justify-between items-center mb-2">
                                            <h4 className="text-lg font-poppins font-semibold">{pkg.name}</h4>
                                            <div
                                                className={`w-6 h-6 rounded-full border-2 ${
                                                    isActive ? "bg-[#CF8E00] border-[#CF8E00]" : "border-gray-400"
                                                }`}
                                            >
                                                {isActive && (
                                                    <svg
                                                        className="w-6 h-6 text-white"
                                                        fill="none"
                                                        stroke="currentColor"
                                                        strokeWidth={3}
                                                        viewBox="0 0 24 24"
                                                    >
                                                        <path d="M5 13l4 4L19 7" />
                                                    </svg>
                                                )}
                                            </div>
                                        </div>
                                        <p>Price: {pkg.price} LKR</p>
                                    </div>
                                );
                            })}
                        </div>
                    </div>

                    {/* Features Section */}
                    <div>
                        <h3 className="font-semibold mb-3">Package Features</h3>
                        <div className="grid grid-cols-2 gap-3">
                            {/* Static Features */}
                            {STATIC_FEATURES.map((name, staticIndex) => {
                                const index = editableClient.features.findIndex((f) => f.name === name);
                                const isActive = index !== -1 && editableClient.features[index].active;
                                const price = index !== -1 ? editableClient.features[index].price : 0;

                                return (
                                    <div
                                        key={`static-${staticIndex}`}
                                        className="flex items-center justify-between border p-2 rounded gap-3"
                                    >
                                        <label className="flex items-center gap-2 cursor-pointer select-none">
                                            <input
                                                type="checkbox"
                                                checked={isActive}
                                                onChange={() => {
                                                    const updatedFeatures = [...editableClient.features];
                                                    if (index !== -1) {
                                                        updatedFeatures[index].active = !updatedFeatures[index].active;
                                                        if (!updatedFeatures[index].active) updatedFeatures[index].price = 0;
                                                    } else {
                                                        updatedFeatures.push({ name, price: 0, active: true });
                                                    }
                                                    const newPrice = calculatePrice(editableClient.package, updatedFeatures);
                                                    setEditableClient((prev) => ({
                                                        ...prev,
                                                        features: updatedFeatures,
                                                        price: newPrice,
                                                    }));
                                                }}
                                                className="cursor-pointer accent-blue-500"
                                            />
                                            <span className={isActive ? "text-blue-600" : "text-gray-500"}>{name}</span>
                                        </label>

                                        {isActive && (
                                            <input
                                                type="number"
                                                min={0}
                                                value={price}
                                                onChange={(e) => {
                                                    const val = parseInt(e.target.value) || 0;
                                                    const updatedFeatures = [...editableClient.features];
                                                    if (index !== -1) updatedFeatures[index].price = val;
                                                    const newPrice = calculatePrice(editableClient.package, updatedFeatures);
                                                    setEditableClient((prev) => ({
                                                        ...prev,
                                                        features: updatedFeatures,
                                                        price: newPrice,
                                                    }));
                                                }}
                                                className="border rounded px-2 py-1 w-24 appearance-none
                          [&::-webkit-inner-spin-button]:appearance-none
                          [&::-webkit-outer-spin-button]:appearance-none
                          [-moz-appearance:textfield]"
                                                placeholder="Price"
                                            />
                                        )}
                                    </div>
                                );
                            })}

                            {/* Dynamic Features */}
                            {editableClient.features
                                .filter((feature) => !STATIC_FEATURES.includes(feature.name))
                                .map((feature, i) => (
                                    <div
                                        key={i}
                                        className="flex items-center justify-between border p-2 rounded gap-3"
                                    >
                                        <label className="flex items-center gap-2 cursor-pointer select-none">
                                            <input
                                                type="checkbox"
                                                checked={feature.active}
                                                onChange={() => toggleFeature(i)}
                                                className="cursor-pointer"
                                            />
                                            <span className={feature.active ? "text-green-600" : "text-gray-500"}>
                        {feature.name}
                      </span>
                                        </label>

                                        {toggledFeatures[i] === true && (
                                            <input
                                                type="number"
                                                min={0}
                                                value={feature.price}
                                                onChange={(e) => {
                                                    const newFeatures = [...editableClient.features];
                                                    newFeatures[i].price = parseInt(e.target.value) || 0;
                                                    const newPrice = calculatePrice(editableClient.package, newFeatures);
                                                    setEditableClient((prev) => ({
                                                        ...prev,
                                                        features: newFeatures,
                                                        price: newPrice,
                                                    }));
                                                }}
                                                className="border rounded px-2 py-1 w-24 appearance-none
                          [&::-webkit-inner-spin-button]:appearance-none
                          [&::-webkit-outer-spin-button]:appearance-none
                          [-moz-appearance:textfield]"
                                                placeholder="Price"
                                            />
                                        )}
                                    </div>
                                ))}
                        </div>
                    </div>

                    <div className="flex justify-end gap-4 mt-6">
                        <button
                            className="px-4 py-2 rounded border border-gray-400 hover:bg-gray-100"
                            onClick={onClose}
                        >
                            Cancel
                        </button>
                        <button
                            className="px-4 py-2 rounded bg-[#CF8E00] text-white hover:bg-[#CF9E01]"
                            onClick={handleUpdateClick}
                        >
                            Update
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
