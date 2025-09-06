import { useState } from "react";
import { X } from "lucide-react";
import type { ClientType } from "./ClientViewDetailsModel";

interface Props {
    onClose: () => void;
    onCreate: (client: ClientType) => void;
}

const packageOptions = [
    { name: "Basic", price: 1000 },
    { name: "Standard", price: 2000 },
    { name: "Premium", price: 3000 },
];

const defaultFeatures = [
    { name: "Doctor System", active: false, price: 0 },
    { name: "Front Desk", active: false, price: 0 },
    { name: "Patient", active: false, price: 0 },
    { name: "Pharmacy System", active: false, price: 0 },
];

export default function CreateClientModal({ onClose, onCreate }: Props) {
    const today = new Date();
    const formattedToday = today.toISOString().split("T")[0];
    const nextMonth = new Date(today);
    nextMonth.setMonth(today.getMonth() + 1);
    const formattedNextBilling = nextMonth.toISOString().split("T")[0];

    const [client, setClient] = useState<any>({
        id: "",
        firstName: "",
        secondName: "",
        name: "",
        email: "",
        contact: "",
        address: "",
        date: formattedToday,
        nextBilling: formattedNextBilling,
        package: "Basic",
        price: 1000,
        features: defaultFeatures,
        billingHistory: [],
    });

    const [toggledFeatures, setToggledFeatures] = useState<boolean[]>(
        defaultFeatures.map(() => false)
    );

    const calculatePrice = (
        pkgName: string,
        features: { name: string; active: boolean; price: number }[]
    ) => {
        const base = packageOptions.find((p) => p.name === pkgName)?.price || 0;
        const extras = features
            .filter((f) => f.active)
            .reduce((sum, f) => sum + (f.price || 0), 0);
        return base + extras;
    };

    const handleChange = (
        e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
    ) => {
        const { name, value } = e.target;
        setClient((prev: any) => {
            const updated = {
                ...prev,
                [name]: value,
            };
            if (name === "firstName" || name === "secondName") {
                updated.name = `${updated.firstName} ${updated.secondName}`.trim();
            }
            return updated;
        });
    };

    const handlePackageChange = (pkgName: string) => {
        const newPrice = calculatePrice(pkgName, client.features);
        setClient((prev: any) => ({
            ...prev,
            package: pkgName,
            price: newPrice,
        }));
    };

    const toggleFeature = (index: number) => {
        const newFeatures = [...client.features];
        const toggled = [...toggledFeatures];

        newFeatures[index].active = !newFeatures[index].active;
        toggled[index] = newFeatures[index].active;

        if (!newFeatures[index].active) {
            newFeatures[index].price = 0;
        }

        const newPrice = calculatePrice(client.package, newFeatures);
        setClient((prev: any) => ({
            ...prev,
            features: newFeatures,
            price: newPrice,
        }));
        setToggledFeatures(toggled);
    };

    const handleCreate = () => {
        const newClient: ClientType = {
            ...client,
            id: `#${Date.now()}`,
        };
        onCreate(newClient);
    };

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto shadow-xl relative">
                <div className="sticky top-0 bg-white flex justify-between items-center p-4 border-b z-10">
                    <h2 className="text-xl font-poppins font-semibold ">Create New Client</h2>
                    <button
                        onClick={onClose}
                        className="text-gray-600 font-poppins  hover:text-gray-800"
                    >
                        <X size={24} />
                    </button>
                </div>

                <div className="p-6 space-y-6 font-poppins">
                    <div className="grid grid-cols-2 font-poppins  gap-4">
                        {[
                            { label: "Client First Name", name: "firstName", type: "text" },
                            { label: "Client Second Name", name: "secondName", type: "text" },
                            { label: "Email", name: "email", type: "email" },
                            { label: "Contact", name: "contact", type: "text" },
                            { label: "Address", name: "address", type: "text" },
                        ].map((field, i) => (
                            <div key={i}>
                                <label className="block font-poppins font-semibold mb-1">{field.label}</label>
                                <input
                                    type={field.type}
                                    name={field.name}
                                    value={client[field.name]}
                                    onChange={handleChange}
                                    className="border font-poppins rounded px-3 py-2 w-full focus:outline-none focus:border-[#CF8E00]"
                                />
                            </div>
                        ))}

                        <div>
                            <label className="block font-poppins font-semibold mb-1">Price (LKR)</label>
                            <input
                                type="number"
                                value={client.price}
                                readOnly
                                className="border font-poppins rounded px-3 py-2 w-full bg-gray-100 cursor-not-allowed"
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
                            {packageOptions.map((pkg) => {
                                const isActive = client.package === pkg.name;
                                return (
                                    <div
                                        key={pkg.name}
                                        className={`border rounded p-4 flex-1 cursor-pointer ${
                                            isActive
                                                ? "border-[#CF8E00] bg-orange-50"
                                                : "border-gray-300"
                                        }`}
                                        onClick={() => handlePackageChange(pkg.name)}
                                    >
                                        <div className="flex justify-between items-center mb-2">
                                            <h4 className="text-lg font-poppins font-semibold">{pkg.name}</h4>
                                            <div
                                                className={`w-6 h-6 font-poppins rounded-full border-2 ${
                                                    isActive
                                                        ? "bg-[#CF8E00] border-[#CF8E00]"
                                                        : "border-gray-400"
                                                }`}
                                            >
                                                {isActive && (
                                                    <svg
                                                        className="w-6 h-6 font-poppins text-white"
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

                    {/* Feature Toggles */}
                    <div>
                        <h3 className="font-semibold mb-3 font-poppins">Package Features</h3>
                        <div className="grid font-poppins grid-cols-2 gap-3">
                            {client.features.map((feature: any, i: number) => (
                                <div
                                    key={i}
                                    className="flex items-center font-poppins justify-between border p-2 rounded gap-3"
                                >
                                    <label className="flex font-poppins items-center gap-2 cursor-pointer select-none">
                                        <input
                                            type="checkbox"
                                            checked={feature.active}
                                            onChange={() => toggleFeature(i)}
                                            className="cursor-pointer"
                                        />
                                        <span
                                            className={`${
                                                feature.active ? "text-green-600" : "text-gray-500"
                                            }`}
                                        >
                      {feature.name}
                    </span>
                                    </label>

                                    {toggledFeatures[i] && (
                                        <input
                                            type="number"
                                            min={0}
                                            value={feature.price}
                                            onChange={(e) => {
                                                const newFeatures = [...client.features];
                                                newFeatures[i].price = parseInt(e.target.value) || 0;
                                                const newPrice = calculatePrice(
                                                    client.package,
                                                    newFeatures
                                                );
                                                setClient((prev: any) => ({
                                                    ...prev,
                                                    features: newFeatures,
                                                    price: newPrice,
                                                }));
                                            }}
                                            className="border font-poppins rounded px-2 py-1 w-24 appearance-none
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

                    {/* Buttons */}
                    <div className="flex justify-end font-poppins gap-4 mt-6">
                        <button
                            onClick={onClose}
                            className="px-4 py-2 rounded font-poppins border border-gray-400 hover:bg-gray-100"
                        >
                            Cancel
                        </button>
                        <button
                            onClick={handleCreate}
                            className="px-4 py-2 rounded font-poppins bg-[#CF8E00] text-white hover:bg-[#CF9E01]"
                        >
                            Create
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
