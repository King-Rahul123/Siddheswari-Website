import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { AnimatePresence, motion as Motion } from "framer-motion";
import ChangePassword from "../Components/ChangePassword";
import { DEMO_SESSION_KEY } from "../utils/demoSession";

export default function Login() {
    const navigate = useNavigate();
    const location = useLocation();
    const [showForgot, setShowForgot] = useState(false);

    const formVariants = {
        hidden: { opacity: 0, y: 18 },
        visible: { opacity: 1, y: 0 },
        exit: { opacity: 0, y: -12 },
    };

    const handleSubmit = (event) => {
        event.preventDefault();
        sessionStorage.setItem(DEMO_SESSION_KEY, "signed-in");
        navigate(location.state?.from || "/dashboard", { replace: true });
    };

    return (
        <div className="relative isolate flex min-h-screen items-center justify-center overflow-hidden bg-[#071f1c] px-4 py-10 sm:px-6">
            <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(circle_at_8%_15%,rgba(45,212,191,.2),transparent_30rem),radial-gradient(circle_at_90%_85%,rgba(245,158,11,.12),transparent_26rem)]"></div>
            <div className="pointer-events-none absolute inset-0 -z-10 opacity-[0.035]" style={{ backgroundImage: "linear-gradient(rgba(255,255,255,.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.5) 1px, transparent 1px)", backgroundSize: "44px 44px" }}></div>

            <Link to="/" className="absolute left-4 top-4 z-10 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-sm font-semibold text-white backdrop-blur-md transition hover:bg-white/15 sm:left-7 sm:top-7">
                <i className="fas fa-arrow-left text-xs" aria-hidden="true"></i>
                Back to website
            </Link>

            <main className="my-12 grid w-full max-w-6xl overflow-hidden rounded-[1.75rem] border border-white/15 bg-white shadow-[0_35px_100px_rgba(0,0,0,.4)] lg:my-0 lg:min-h-[650px] lg:grid-cols-[1.02fr_.98fr]">
                <section className="relative flex flex-col justify-between overflow-hidden bg-[linear-gradient(145deg,#0b3832_0%,#115e59_55%,#0f766e_100%)] p-6 text-white sm:p-9 lg:p-12">
                    <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full border border-white/10"></div>
                    <div className="pointer-events-none absolute -right-8 -top-8 h-40 w-40 rounded-full border border-amber-200/10"></div>

                    <div className="relative">
                        <div className="flex items-center gap-4">
                            <div className="grid h-16 w-16 shrink-0 place-items-center overflow-hidden rounded-2xl border border-white/20 bg-white shadow-lg sm:h-[4.5rem] sm:w-[4.5rem]">
                                <img src="/assets/Maa%20Kali.png" alt="Maa Kali" className="h-full w-full object-contain p-1" />
                            </div>
                            <div>
                                <p className="text-lg font-extrabold tracking-tight sm:text-xl">Siddheswari</p>
                                <p className="mt-0.5 text-xs font-medium tracking-wide text-teal-100/75 sm:text-sm">Medical Distributor</p>
                            </div>
                        </div>

                        <div className="mt-9 sm:mt-14">
                            <p className="inline-flex items-center gap-2 rounded-full border border-amber-100/20 bg-white/10 px-3 py-1.5 text-[11px] font-bold uppercase tracking-[0.16em] text-amber-100">
                                <span className="h-1.5 w-1.5 rounded-full bg-amber-300"></span>
                                Trusted pharmaceutical distribution
                            </p>
                            <h1 className="mt-5 max-w-lg text-3xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-[2.65rem]">
                                Welcome to your <span className="text-amber-300">healthcare</span> network.
                            </h1>
                            <p className="mt-4 max-w-md text-sm leading-6 text-teal-50/75 sm:text-base sm:leading-7">
                                Dependable service and quality pharmaceutical supplies for pharmacies, clinics, and healthcare professionals.
                            </p>
                        </div>
                    </div>

                    <div className="relative mt-8 hidden border-t border-white/15 pt-6 sm:block lg:mt-12">
                        <div className="grid grid-cols-2 gap-3">
                            <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/5 p-3">
                                <span className="grid h-10 w-10 place-items-center rounded-lg bg-white/10 text-amber-300"><i className="fas fa-boxes-stacked" aria-hidden="true"></i></span>
                                <span className="text-xs font-semibold leading-5 text-white/85">Wide product<br />availability</span>
                            </div>
                            <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/5 p-3">
                                <span className="grid h-10 w-10 place-items-center rounded-lg bg-white/10 text-amber-300"><i className="fas fa-truck-fast" aria-hidden="true"></i></span>
                                <span className="text-xs font-semibold leading-5 text-white/85">Reliable, timely<br />delivery</span>
                            </div>
                        </div>
                        <p className="mt-5 text-xs text-teal-100/55">Serving healthcare partners with care and commitment.</p>
                    </div>
                </section>

                <section className="flex items-center justify-center bg-white px-6 py-9 sm:px-10 sm:py-12 lg:px-12">
                    <div className="w-full max-w-md">
                        <div className="mb-8">
                            <p className="text-xs font-bold uppercase tracking-[0.18em] text-teal-700">Account access</p>
                            <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900">Sign in</h2>
                            <p className="mt-2 text-sm leading-6 text-slate-500">Enter your details to continue to your account.</p>
                        </div>

                        <AnimatePresence mode="wait">
                            <Motion.form
                                onSubmit={handleSubmit}
                                variants={formVariants}
                                initial="hidden"
                                animate="visible"
                                exit="exit"
                                transition={{ duration: 0.25, ease: "easeOut" }}
                                className="space-y-5"
                            >
                                <div>
                                    <label htmlFor="user-id" className="mb-1.5 block text-sm font-semibold text-slate-700">User ID</label>
                                    <div className="relative">
                                        <i className="fas fa-user absolute left-4 top-1/2 -translate-y-1/2 text-sm text-slate-400" aria-hidden="true"></i>
                                        <input id="user-id" required type="text" placeholder="Enter your user ID" autoComplete="username" className="w-full rounded-xl border border-slate-200 bg-slate-50 py-3.5 pl-11 pr-4 text-sm text-slate-900 outline-none placeholder:text-slate-400 transition focus:border-teal-600 focus:bg-white focus:ring-4 focus:ring-teal-600/10" />
                                    </div>
                                </div>

                                <div>
                                    <label htmlFor="password" className="mb-1.5 block text-sm font-semibold text-slate-700">Password</label>
                                    <div className="relative">
                                        <i className="fas fa-lock absolute left-4 top-1/2 -translate-y-1/2 text-sm text-slate-400" aria-hidden="true"></i>
                                        <input id="password" required type="password" placeholder="Enter your password" autoComplete="current-password" className="w-full rounded-xl border border-slate-200 bg-slate-50 py-3.5 pl-11 pr-4 text-sm text-slate-900 outline-none placeholder:text-slate-400 transition focus:border-teal-600 focus:bg-white focus:ring-4 focus:ring-teal-600/10" />
                                    </div>
                                </div>

                                <div className="flex justify-end">
                                    <button type="button" onClick={() => setShowForgot(true)} className="text-sm font-semibold text-teal-700 hover:text-teal-900 hover:underline">
                                        Forgot password?
                                    </button>
                                </div>

                                <button type="submit" className="group flex w-full items-center justify-center gap-2 rounded-xl bg-teal-800 px-5 py-3.5 text-sm font-bold text-white shadow-lg shadow-teal-900/15 transition hover:-translate-y-0.5 hover:bg-teal-900 hover:shadow-xl focus-visible:outline-teal-700">
                                    Sign in to account
                                    <i className="fas fa-arrow-right text-xs transition-transform group-hover:translate-x-1" aria-hidden="true"></i>
                                </button>
                            </Motion.form>
                        </AnimatePresence>

                        <p className="mt-6 text-center text-sm text-slate-500">
                            Don’t have an account? <span className="font-semibold text-teal-700 hover:text-teal-900">Contact admin</span>
                        </p>
                    </div>
                </section>
            </main>

            <AnimatePresence>
                {showForgot && <ChangePassword onClose={() => setShowForgot(false)} />}
            </AnimatePresence>
        </div>
    );
}
