export default function Navbar() {
    return (
        <div className="flex justify-between items-center p-4 bg-white shadow">
            <h1 className="text-xl font-bold text-primary">Dashboard</h1>
            <div className="flex items-center gap-4">
                <span>Hasika Rathnayaka</span>
                <img src="/avatar.png" alt="avatar" className="w-10 h-10 rounded-full" />
            </div>
        </div>
    );
}
