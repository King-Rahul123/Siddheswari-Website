import { Link } from "react-router-dom";

export default function Header({ setSidebarOpen }) {
    return (
        <header className="sticky top-0 z-30 w-full border-b border-teal-900/10 bg-[#fafffd]/95 backdrop-blur-xl">
            <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-3 lg:px-8">
                <Link to="/" className="flex items-center gap-3">
                    <img 
                        src="/assets/Maa%20Kali.png"
                        width="44" height="44" alt="Maa Kali" className="h-11 w-11 rounded-full border border-amber-300 bg-amber-50 object-contain p-0.5 shadow-sm" />
                    <div>
                        <h1 className="text-base font-bold tracking-tight text-slate-900 md:text-lg">Siddheswari</h1>
                        <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-teal-700">Medical Distributor</p>
                    </div>
                </Link>

                {/* Desktop Menu View */}
                <nav className="hidden items-center gap-1 md:flex">
                    <Link to="/" className="rounded-lg px-3 py-2 text-sm font-semibold text-slate-600 hover:bg-slate-100 hover:text-teal-700">Home</Link>
                    <Link to="/products" className="rounded-lg px-3 py-2 text-sm font-semibold text-slate-600 hover:bg-slate-100 hover:text-teal-700">Products</Link>
                    <a href="/#companies" className="rounded-lg px-3 py-2 text-sm font-semibold text-slate-600 hover:bg-slate-100 hover:text-teal-700">Companies</a>
                    <a href="/#about" className="rounded-lg px-3 py-2 text-sm font-semibold text-slate-600 hover:bg-slate-100 hover:text-teal-700">About</a>
                    <a href="/#contact" className="rounded-lg px-3 py-2 text-sm font-semibold text-slate-600 hover:bg-slate-100 hover:text-teal-700">Contact</a>
                    <Link to="/login" className="ml-2 rounded-lg bg-teal-700 px-4 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-teal-800">Sign in</Link>
                </nav>

                {/* Mobile View */}
                <div className="relative flex items-center justify-between md:hidden gap-3">
                    <button className="grid h-10 w-10 place-items-center rounded-lg border border-slate-200 text-slate-700" onClick={() => setSidebarOpen(true)} aria-label="Open menu"><i className="fas fa-bars"></i></button>
                </div>
            </div>
        </header>
    )
}