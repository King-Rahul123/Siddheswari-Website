import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";

export default function ProfilePopup({ open, onClose, anchorRect }) {
    const containerRef = useRef(null);

    useEffect(() => {
        if (!open) return undefined;
        const handleClickOutside = (event) => {
            if (containerRef.current && !containerRef.current.contains(event.target)) {
                onClose();
            }
        };
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, [open, onClose]);

    if (!open) return null;

    const top = anchorRect ? Math.round(anchorRect.bottom + 8) : 64;
    const right = anchorRect ? Math.round(window.innerWidth - anchorRect.right + 8) : 20;

    return (
        <div ref={containerRef} style={{ position: "fixed", top: `${top}px`, right: `${right}px`, zIndex: 60 }} className="w-64 rounded-lg bg-white p-4 shadow-lg">
            <div className="mb-2 flex items-start justify-between">
                <h3 className="text-lg font-semibold">Profile</h3>
                <button type="button" aria-label="Close profile popup" onClick={onClose} className="text-slate-500 hover:text-black">&times;</button>
            </div>
            <div className="space-y-6">
                <div className="flex flex-col items-center gap-4">
                    <div className="h-20 w-20 overflow-hidden rounded-full bg-slate-100">
                        <img src="https://i.pravatar.cc/160" alt="Profile" className="h-full w-full object-cover" />
                    </div>
                    <div className="text-center">
                        <h3 className="text-xl font-semibold">Prasanta Kumar Adak</h3>
                        <p className="text-sm text-slate-600">prasanta@example.com</p>
                        <p className="mt-1 text-sm text-slate-500">Owner · Siddheswari Shop</p>
                        <p className="mt-1 text-sm text-slate-500">Contact: +91 9876543210</p>
                    </div>
                </div>
                <div className="flex justify-center gap-3 pt-2 text-[12px]">
                    <Link to="/logout" className="rounded-lg bg-red-500 px-4 py-2 text-white hover:bg-red-700">Log-out</Link>
                    <Link to="/dashboard/profile" onClick={onClose} className="rounded-lg bg-gray-500 px-4 py-2 text-white hover:bg-gray-700">Profile</Link>
                </div>
            </div>
        </div>
    );
}
