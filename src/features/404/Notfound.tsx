import { Link } from "react-router-dom";

export default function Notfound() {
    return (
        <div className="flex items-center justify-center h-screen bg-[#FDF7EF] text-gray-800 px-4">
            <div className="text-center max-w-md">
                <div className="text-7xl font-bold text-[#CF8E00] mb-4">404</div>
                <h2 className="text-2xl font-semibold mb-2">Page Not Found</h2>
                <p className="mb-6 text-gray-600">
                    Sorry, the page you’re looking for doesn’t exist or was moved. Please check the URL or go back to the homepage.
                </p>
                <Link
                    to="/"
                    className="inline-block bg-[#CF8E00] text-white px-6 py-3 rounded-md font-medium hover:bg-[#b57800] transition"
                >
                    Back to Dashboard
                </Link>
            </div>
        </div>
    );
}
