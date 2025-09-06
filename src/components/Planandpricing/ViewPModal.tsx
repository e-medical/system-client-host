interface Plan {
    name: string;
    monthlyPrice: string;
    yearlyPrice: string;
    freeDuration: string;
    staticFeatures: string[];
    subFeatures: string[];
}

interface Props {
    isOpen: boolean;
    onClose: () => void;
    plan: Plan | null;
}

export default function ViewPlanModal({ isOpen, onClose, plan }: Props) {
    if (!isOpen || !plan) return null;

    return (
        <div className="fixed inset-0 bg-black/50 flex justify-center items-center z-50">
            <div className="bg-white w-full max-w-lg rounded-xl shadow-lg text-sm max-h-[90vh] flex flex-col">
                {/* Header */}
                <div className="sticky top-0 bg-white z-10 px-6 pt-6 pb-3 border-b rounded-t-xl">
                    <h2 className="text-lg font-bold">View Plan</h2>
                </div>

                {/* Scrollable Body */}
                <div className="px-6 py-4 space-y-4 overflow-y-auto flex-1">
                    <div><strong>Plan Name:</strong> {plan.name}</div>
                    <div><strong>Monthly Price:</strong> LKR {plan.monthlyPrice}</div>
                    <div><strong>Yearly Price:</strong> LKR {plan.yearlyPrice}</div>
                    <div><strong>Free Duration:</strong> {plan.freeDuration} days</div>
                    <div>
                        <strong>Static Features:</strong>
                        <ul className="list-disc pl-6 text-gray-700 max-h-40 overflow-auto">
                            {plan.staticFeatures.map((f, i) => (
                                <li key={i}>{f}</li>
                            ))}
                        </ul>
                    </div>
                    <div>
                        <strong>Sub Features:</strong>
                        <ul className="list-disc pl-6 text-gray-700 max-h-40 overflow-auto">
                            {plan.subFeatures.map((f, i) => (
                                <li key={i}>{f}</li>
                            ))}
                        </ul>
                    </div>
                </div>

                {/* Footer */}
                <div className="sticky bottom-0 bg-white px-6 py-4 border-t rounded-b-xl flex justify-end">
                    <button
                        onClick={onClose}
                        className="px-4 py-2 bg-gray-200 rounded hover:bg-gray-300"
                    >
                        Close
                    </button>
                </div>
            </div>
        </div>
    );
}
