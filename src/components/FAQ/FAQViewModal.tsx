import type {FAQ} from "./FAQFormModal";

interface Props {
    faq: FAQ | null;
    onClose: () => void;
}

export default function FAQViewModal({ faq, onClose }: Props) {
    if (!faq) return null;

    return (
        <div className="fixed inset-0 z-50 bg-black bg-opacity-60 flex items-center justify-center p-4">
            <div className="bg-white w-full max-w-md p-6 rounded-xl shadow-lg relative">
                <h2 className="text-xl font-bold mb-4 font-poppins text-gray-800">View FAQ</h2>
                <button
                    onClick={onClose}
                    className="absolute top-4 right-4 text-gray-500 hover:text-gray-800 text-xl"
                    aria-label="Close"
                    type="button"
                >
                    &times;
                </button>

                <div className="space-y-3 font-poppins">
                    <p>
                        <strong>Question:</strong> {faq.question}
                    </p>
                    <p>
                        <strong>Answer:</strong> {faq.answer}
                    </p>
                    <p>
                        <strong>Status:</strong>{" "}
                        <span
                            className={`ml-2 px-2 font-poppins py-1 text-sm rounded-full ${
                                faq.activeStatus
                                    ? "bg-green-100 text-green-700"
                                    : "bg-red-100 text-red-700"
                            }`}
                        >
              {faq.activeStatus ? "Active" : "Inactive"}
            </span>
                    </p>
                </div>
            </div>
        </div>
    );
}
