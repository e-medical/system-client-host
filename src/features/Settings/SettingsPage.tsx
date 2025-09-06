import { Pencil, Camera } from "lucide-react";
import Topbar from "../../components/Topbar";
import { useEffect, useState } from "react";
import Cookies from "js-cookie";
import { HostService } from "../../Services/HostService.ts";
import Cropper from "react-easy-crop";
import { toastSuccess, toastError } from "../../utils/toastUtils"; // Adjust path if needed

function getCroppedImg(imageSrc: string, croppedAreaPixels: any): Promise<string> {
    return new Promise((resolve, reject) => {
        const image = new Image();
        image.src = imageSrc;
        image.onload = () => {
            const canvas = document.createElement("canvas");
            const ctx = canvas.getContext("2d");
            if (!ctx) return reject("Canvas context not available");

            canvas.width = croppedAreaPixels.width;
            canvas.height = croppedAreaPixels.height;

            ctx.drawImage(
                image,
                croppedAreaPixels.x,
                croppedAreaPixels.y,
                croppedAreaPixels.width,
                croppedAreaPixels.height,
                0,
                0,
                croppedAreaPixels.width,
                croppedAreaPixels.height
            );

            resolve(canvas.toDataURL("image/jpeg"));
        };
        image.onerror = () => reject("Failed to load image");
    });
}

interface HostProfile {
    firstName: string;
    lastName: string;
    userEmail: string;
    avatarUrl: string;
}

export default function Profile() {
    const [isEditing, setIsEditing] = useState(false);
    const [profile, setProfile] = useState<HostProfile>({
        firstName: "",
        lastName: "",
        userEmail: "",
        avatarUrl: "",
    });

    const [firstName, setFirstName] = useState("");
    const [lastName, setLastName] = useState("");
    const [name, setName] = useState("");

    const [showCrop, setShowCrop] = useState(false);
    const [selectedImage, setSelectedImage] = useState<string | null>(null);
    const [crop, setCrop] = useState({ x: 0, y: 0 });
    const [zoom, setZoom] = useState(1);
    const [croppedAreaPixels, setCroppedAreaPixels] = useState<any>(null);

    useEffect(() => {
        const fetchProfile = async () => {
            const userDataStr = Cookies.get("userData");
            if (!userDataStr) return;

            let userData;
            try {
                userData = JSON.parse(userDataStr);
            } catch {
                return;
            }

            const loggedInUserId = userData._id || userData.id;
            if (!loggedInUserId) return;

            const res = await HostService.getHostById(loggedInUserId);
            const data = res.data || res;

            if (!data) return;

            setProfile(data);
            setFirstName(data.firstName || "");
            setLastName(data.lastName || "");
            setName(`${data.firstName || ""} ${data.lastName || ""}`.trim());
        };

        fetchProfile();
    }, []);

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                setSelectedImage(reader.result as string);
                setShowCrop(true);
            };
            reader.readAsDataURL(file);
        }
    };

    const onCropComplete = (_: any, croppedPixels: any) => {
        setCroppedAreaPixels(croppedPixels);
    };

    const handleCropSave = async () => {
        if (!selectedImage || !croppedAreaPixels) return;
        const croppedImage = await getCroppedImg(selectedImage, croppedAreaPixels);
        setProfile((prev) => ({ ...prev, avatarUrl: croppedImage }));
        setShowCrop(false);
    };

    const handleSave = async () => {
        try {
            const userDataStr = Cookies.get("userData");
            if (!userDataStr) {
                toastError("User data not found in cookies.");
                return;
            }

            const userData = JSON.parse(userDataStr);
            const userId = userData._id || userData.id;
            if (!userId) {
                toastError("User ID is missing.");
                return;
            }

            const updateData = {
                firstName,
                lastName,
                avatarUrl: profile.avatarUrl,
            };

            await HostService.updateHost(userId, updateData);

            setProfile((prev) => ({
                ...prev,
                firstName,
                lastName,
                avatarUrl: profile.avatarUrl,
            }));

            setName(`${firstName} ${lastName}`);
            setIsEditing(false);

            toastSuccess("Profile updated successfully!");
        } catch (error: any) {
            console.error("Error updating host:", error);
            toastError("Failed to update profile. Please try again.");
        }
    };

    return (
        <div className="p-6">
            <Topbar showExport={false} showFilter={false} />

            <div className="mx-auto p-6 bg-white rounded-lg shadow">
                <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center space-x-4">
                        <div className="relative font-poppins w-16 h-16">
                            <img
                                src={profile.avatarUrl}
                                alt="Avatar"
                                className="w-16 h-16 rounded-full object-cover"
                            />
                            {isEditing && (
                                <>
                                    <label
                                        htmlFor="avatarInput"
                                        className="absolute bottom-0 right-0 bg-white p-1 rounded-full cursor-pointer shadow"
                                    >
                                        <Camera size={16} />
                                    </label>
                                    <input
                                        id="avatarInput"
                                        type="file"
                                        accept="image/*"
                                        onChange={handleFileChange}
                                        className="hidden"
                                    />
                                </>
                            )}
                        </div>
                        <div>
                            <h2 className="text-xl font-poppins font-semibold text-gray-800">{name}</h2>
                            <p className="text-sm font-poppins text-gray-500">{profile.userEmail}</p>
                        </div>
                    </div>
                    <button
                        className="p-2 rounded hover:bg-gray-100"
                        onClick={() => setIsEditing((prev) => !prev)}
                    >
                        <Pencil size={18} />
                    </button>
                </div>

                <div>
                    <h3 className="text-lg font-poppins font-semibold mb-2 text-gray-800">Personal Information</h3>
                    <p className="text-sm font-poppins text-gray-600 mb-4">
                        Manage your information details, including name, email, and password.
                    </p>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                            <label className="block font-poppins text-sm font-medium text-gray-700 mb-1">First Name</label>
                            <input
                                type="text"
                                value={firstName}
                                readOnly={!isEditing}
                                onChange={(e) => setFirstName(e.target.value)}
                                className={`w-full font-poppins px-3 py-2 border focus:outline-none focus:border-[#CF8E00] focus:ring-[0.5] border-gray-300 rounded text-sm ${
                                    isEditing ? "bg-white" : "bg-gray-100"
                                }`}
                            />
                        </div>

                        <div>
                            <label className="block font-poppins text-sm font-medium text-gray-700 mb-1">Last Name</label>
                            <input
                                type="text"
                                value={lastName}
                                readOnly={!isEditing}
                                onChange={(e) => setLastName(e.target.value)}
                                className={`w-full px-3 py-2 font-poppins border focus:outline-none focus:border-[#CF8E00] focus:ring-[0.5] border-gray-300 rounded text-sm ${
                                    isEditing ? "bg-white" : "bg-gray-100"
                                }`}
                            />
                        </div>

                        <div>
                            <label className="block font-poppins text-sm font-medium text-gray-700 mb-1">Email</label>
                            <input
                                type="text"
                                value={profile.userEmail}
                                disabled
                                className="w-full font-poppins px-3 py-2 border border-gray-300 rounded bg-gray-100 text-sm text-gray-500 cursor-not-allowed"
                                tabIndex={-1}
                            />
                        </div>

                        <div>
                            <label className="block font-poppins text-sm font-medium text-gray-700 mb-1">Password</label>
                            <div className="flex items-center space-x-2">
                                <input
                                    type="password"
                                    value="************"
                                    disabled
                                    tabIndex={-1}
                                    className="w-full font-poppins px-3 py-2 border border-gray-300 rounded bg-gray-100 text-sm text-gray-500 cursor-not-allowed"
                                />
                            </div>
                        </div>
                    </div>

                    {isEditing && (
                        <div className="mt-6 text-right font-poppins">
                            <button
                                className="bg-[#CF8E00] font-poppins hover:bg-[#CF9E00] text-white px-4 py-2 rounded"
                                onClick={handleSave}
                            >
                                Save Changes
                            </button>
                        </div>
                    )}
                </div>
            </div>

            {/* Custom Crop Modal */}
            {showCrop && (
                <div className="fixed inset-0 z-50 bg-black bg-opacity-60 flex items-center justify-center">
                    <div className="bg-white p-4 rounded-lg w-[90%] max-w-md relative">
                        <div className="h-64  relative">
                            <Cropper
                                image={selectedImage!}
                                crop={crop}
                                zoom={zoom}
                                aspect={1}
                                onCropChange={setCrop}
                                onZoomChange={setZoom}
                                onCropComplete={onCropComplete}
                            />
                        </div>
                        <div className="mt-4 flex justify-end space-x-2">
                            <button
                                className="px-4 py-2 rounded bg-gray-300"
                                onClick={() => setShowCrop(false)}
                            >
                                Cancel
                            </button>
                            <button
                                className="px-4 py-2 rounded bg-[#CF8E00] text-white"
                                onClick={handleCropSave}
                            >
                                Crop & Save
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
