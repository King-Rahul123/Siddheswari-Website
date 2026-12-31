import { Link, useLocation } from "react-router-dom";
import { useEffect } from "react";

const Sidebar = ({ open, setOpen }) => {
    const location = useLocation();
    
    const isActive = (path) =>
        location.pathname === path
            ? "bg-teal-50 text-teal-700 font-bold"
            : "text-slate-700 font-medium hover:bg-slate-100 hover:text-teal-700";

    useEffect(() => {
        const handleResize = () => {
            if (window.innerWidth >= 768) {setOpen(false);}
        };
        window.addEventListener("resize", handleResize);
        return () => window.removeEventListener("resize", handleResize);
    }, [setOpen]);

    return (
        <>
            {open && (<div className="fixed inset-0 bg-slate-950/40 backdrop-blur-sm z-40 md:hidden" onClick={() => setOpen(false)} />)}

            {/* Sidebar */}
            <aside className={`md:hidden fixed top-0 right-0 h-screen w-72 bg-white shadow-2xl z-50 transform transition-transform duration-300 ease-in-out ${open ? "translate-x-0" : "translate-x-full"}`}>
                <div className="flex items-center justify-between border-b px-5 py-4">
                    <span className="font-bold text-slate-900">Menu</span>
                    <button className="grid h-9 w-9 place-items-center rounded-lg bg-slate-100 text-slate-600" onClick={() => setOpen(false)} aria-label="Close menu"><i className="fas fa-times"></i></button>
                </div>

                <nav className="px-5 py-5">
                    <ul className="flex flex-col gap-2">
                        <Link to="/" className={`rounded-lg px-4 py-3 transition-colors ${isActive("/")}`} onClick={() => setOpen(false)}>Home</Link>
                        <Link to="/products" className={`rounded-lg px-4 py-3 transition-colors ${isActive("/products")}`} onClick={() => setOpen(false)}>Products</Link>
                        <a href="/#companies" className={`rounded-lg px-4 py-3 transition-colors ${isActive("/articals")}`} onClick={() => setOpen(false)}>Companies</a>
                        <a href="/#about" className="rounded-lg px-4 py-3 text-slate-700" onClick={() => setOpen(false)}>About</a>
                        <a href="/#contact" className="rounded-lg px-4 py-3 text-slate-700" onClick={() => setOpen(false)}>Contact Us</a>
                        <Link to="/login" className="mt-3 rounded-lg bg-teal-700 px-4 py-3 text-center font-semibold text-white" onClick={() => setOpen(false)}>Sign in</Link>
                    </ul>
                </nav>
            </aside>
        </>
    );
};

export default Sidebar;
