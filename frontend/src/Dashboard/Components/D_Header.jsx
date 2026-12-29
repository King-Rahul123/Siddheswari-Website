import { useEffect, useState } from "react";
import ProfilePopup from "../Popup/ProfilePopup";

export default function D_Header({ setMobileMenubarOpen }) {
    const [time, setTime] = useState(new Date());
    const [profileOpen, setProfileOpen] = useState(false);
    const [profileAnchor, setProfileAnchor] = useState(null);

    useEffect(() => {
        const timer = setInterval(() => setTime(new Date()), 1000);
        return () => clearInterval(timer);
    }, []);

    return (
        <div className="px-4 pt-4 md:px-6 md:pt-6">
            <header className="flex items-center justify-between rounded-2xl border border-slate-200 bg-white px-4 py-3 shadow-sm md:px-6 md:py-4">
                <div className="hidden md:block">
                    <p className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-400">Overview</p>
                    <h2 className="mt-1 text-lg font-bold text-slate-900">Welcome, <span className="text-teal-700">Prasanta Kumar Adak</span></h2>
                </div>
                <h2 className="text-lg font-bold text-slate-900 md:hidden">Dashboard</h2>
                
                <div className="flex items-center gap-3">
                    {/* Date & Time */}
                    <div className="hidden text-right leading-tight md:flex md:flex-col">
                        <p className="text-xs font-bold text-slate-700">{time.toLocaleDateString("en-GB", { day: "2-digit", month: "long", year: "numeric" })}</p>
                        <p className="mt-1 font-mono text-xs text-slate-500">{time.toLocaleTimeString()}</p>
                    </div>

                    {/* Notification */}
                    <button className="relative hidden md:block hover:bg-white/20 p-1 rounded-full">
                        <i className="far fa-bell text-2xl text-black"></i>
                        <span className="absolute -top-1 right-0 bg-red-500 text-xs w-5 h-5 flex items-center justify-center rounded-full">3</span>
                    </button>

                    {/* Profile */}
                    <button onClick={(e) => { const rect = e.currentTarget.getBoundingClientRect(); setProfileAnchor(rect); setProfileOpen(true); }} className="h-10 w-10 rounded-full bg-white flex items-center justify-center overflow-hidden">
                        <img src="https://i.pravatar.cc/40" alt="Profile" className="h-full w-full object-cover" />
                    </button>

                    {/* Menue Bar */}
                    <button className="md:hidden" onClick={() => setMobileMenubarOpen(prev => !prev)}>
                        <i className="fas fa-bars text-2xl text-black"></i>
                    </button>
                </div>
            </header>
            <ProfilePopup open={profileOpen} onClose={() => setProfileOpen(false)} anchorRect={profileAnchor} />
        </div>
    );
}
