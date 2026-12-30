import { useEffect, useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";
import HelpAssistant from "../Components/Assistant.jsx";
import Loader from "../Components/Loader.jsx";
import {
    COMPANY_DIRECTORY_UPDATED_EVENT,
    readCompanyDirectory,
} from "../data/companyDirectory";

const firmDescriptions = {
    "new-siddheswari": "Based in Kushpata, Ghatal, New Siddheswari Distributors supplies medicines and healthcare products to hospitals, pharmacies, and medical professionals across the region.",
    "new-gita": "Located in Ghatal, New Gita Enterprise works with healthcare providers to support reliable distribution and the availability of quality medical products.",
    "maa-kali": "Maa Kali Enterprise is part of our three-firm distribution network. Its partner companies are not listed yet; contact our team for more information.",
};

function LinkOrAnchor() {
    return (
        <Link to="/products" className="rounded-xl border border-white/20 bg-white/10 px-5 py-3 text-sm font-bold text-white backdrop-blur-md hover:border-white/40 hover:bg-white/15">
            Browse products
        </Link>
    );
}

function Metric({ value, label }) {
    return (
        <div>
            <p className="text-xl font-bold text-white md:text-2xl">{value}</p>
            <p className="mt-1 text-xs leading-4 text-teal-100/70 md:text-sm">{label}</p>
        </div>
    );
}

function FirmCard({ firm, isActive, onSelect }) {
    return (
        <button
            type="button"
            onClick={() => {
                onSelect(firm.id);
                document.getElementById("companies")?.scrollIntoView({ behavior: "smooth" });
            }}
            className={`group rounded-2xl border p-5 text-left shadow-sm transition hover:-translate-y-1 hover:shadow-lg ${isActive ? "border-teal-700 bg-teal-50 ring-2 ring-teal-700/10" : "border-slate-200 bg-white hover:border-teal-300"}`}
            aria-label={`View ${firm.companies.length} partner companies for ${firm.name}`}
        >
            <span className="flex items-center gap-4">
                <img src={firm.logo} alt="" className="h-16 w-16 shrink-0 rounded-xl border border-slate-100 bg-white object-contain p-1.5" />
                <span className="min-w-0">
                    <span className="block text-base font-bold leading-6 text-slate-900">{firm.name}</span>
                    <span className="mt-1 block text-sm text-slate-500">{firm.companies.length} partner companies</span>
                </span>
            </span>
            <span className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4 text-sm font-bold text-teal-800">
                View companies <i className="fas fa-arrow-right transition-transform group-hover:translate-x-1" aria-hidden="true"></i>
            </span>
        </button>
    );
}

function CompanyCard({ company }) {
    const initials = company.name
        .split(/\s+/)
        .filter(Boolean)
        .slice(0, 2)
        .map((word) => word[0])
        .join("")
        .toUpperCase();

    return (
        <article className="flex min-h-32 flex-col items-center justify-center gap-3 rounded-2xl border border-slate-200 bg-white p-4 text-center shadow-sm transition hover:-translate-y-0.5 hover:border-teal-200 hover:shadow-md">
            {company.logo ? (
                <img src={company.logo} alt={`${company.name} logo`} className="h-14 w-14 rounded-xl border border-slate-100 bg-white object-contain p-1.5" />
            ) : (
                <span aria-label={`${company.name} logo not uploaded`} className="grid h-14 w-14 place-items-center rounded-xl border border-teal-100 bg-teal-50 text-sm font-extrabold text-teal-800">
                    {initials}
                </span>
            )}
            <h3 className="text-sm font-bold leading-5 text-slate-800">{company.name}</h3>
        </article>
    );
}

function ServiceLabel({ icon, title }) {
    return (
        <div className="flex items-center gap-3 rounded-xl border border-teal-900/10 bg-white/70 px-3 py-3 shadow-sm">
            <span className="grid h-9 w-9 place-items-center rounded-lg bg-teal-900 text-amber-300"><i className={`fas ${icon}`}></i></span>
            <span className="text-sm font-bold text-slate-800">{title}</span>
        </div>
    );
}

export default function Lannding() {
    const [sent, setSent] = useState(false);
    const [isPageLoading, setIsPageLoading] = useState(true);
    const [companyDirectory, setCompanyDirectory] = useState(readCompanyDirectory);
    const [selectedFirmId, setSelectedFirmId] = useState("");
    const [companySearch, setCompanySearch] = useState("");
    const formRef = useRef();
    const pageContentRef = useRef(null);

    useEffect(() => {
        const refreshDirectory = () => setCompanyDirectory(readCompanyDirectory());
        window.addEventListener(COMPANY_DIRECTORY_UPDATED_EVENT, refreshDirectory);
        window.addEventListener("storage", refreshDirectory);
        return () => {
            window.removeEventListener(COMPANY_DIRECTORY_UPDATED_EVENT, refreshDirectory);
            window.removeEventListener("storage", refreshDirectory);
        };
    }, []);

    useEffect(() => {
        const pageContent = pageContentRef.current;
        if (!pageContent) return undefined;

        const startedAt = Date.now();
        const pendingImages = Array.from(pageContent.querySelectorAll("img")).filter((image) => !image.complete);
        const remainingImages = new Set(pendingImages);
        let finished = false;
        let revealTimer;

        const handleImageDone = (event) => {
            remainingImages.delete(event.currentTarget);
            if (remainingImages.size === 0) finishLoading();
        };

        const finishLoading = () => {
            if (finished) return;
            finished = true;
            window.clearTimeout(fallbackTimer);
            pendingImages.forEach((image) => {
                image.removeEventListener("load", handleImageDone);
                image.removeEventListener("error", handleImageDone);
            });
            revealTimer = window.setTimeout(
                () => setIsPageLoading(false),
                Math.max(0, 2000 - (Date.now() - startedAt)),
            );
        };

        const fallbackTimer = window.setTimeout(finishLoading, 5000);
        if (pendingImages.length === 0) {
            finishLoading();
        } else {
            pendingImages.forEach((image) => {
                image.addEventListener("load", handleImageDone, { once: true });
                image.addEventListener("error", handleImageDone, { once: true });
            });
        }

        return () => {
            window.clearTimeout(fallbackTimer);
            window.clearTimeout(revealTimer);
            pendingImages.forEach((image) => {
                image.removeEventListener("load", handleImageDone);
                image.removeEventListener("error", handleImageDone);
            });
        };
    }, []);

    // Scroll to section after page loading
    useEffect(() => {
        if (isPageLoading) return;

        const scrollToHash = () => {
            const id = window.location.hash.slice(1);

            if (id) {
                document.getElementById(id)?.scrollIntoView({
                    behavior: "smooth",
                    block: "start",
                });
            }
        };

        scrollToHash();

        window.addEventListener("hashchange", scrollToHash);

        return () => {
            window.removeEventListener("hashchange", scrollToHash);
        };
    }, [isPageLoading]);

    const totalCompanies = companyDirectory.reduce(
        (total, firm) => total + firm.companies.length,
        0
    );

    const selectedFirm = companyDirectory.find((firm) => firm.id === selectedFirmId) || companyDirectory[0];
    
    const visibleCompanies = useMemo(() => (
        selectedFirm?.companies.filter((company) => company.name.toLowerCase().includes(companySearch.trim().toLowerCase())) || []
    ), [companySearch, selectedFirm]);

    const sendEmail = (e) => {
        e.preventDefault();
        const data = new FormData(formRef.current);
        const subject = encodeURIComponent(`Website enquiry from ${data.get("user_name")}`);
        const body = encodeURIComponent(`Name: ${data.get("user_name")}\nEmail: ${data.get("user_email")}\n\n${data.get("message")}`);
        setSent(true);
        window.location.href = `mailto:siddheswaritelecomghatal@gmail.com?subject=${subject}&body=${body}`;
    };
    
    return (
        <>
        {isPageLoading && (
            <Loader message="Loading your experience" />
        )}

        <main ref={pageContentRef} aria-busy={isPageLoading} aria-hidden={isPageLoading} className="w-full overflow-hidden bg-[#f7f9f8]">
            <section className="relative isolate">
                <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_78%_18%,rgba(45,212,191,0.22),transparent_28%),radial-gradient(circle_at_12%_85%,rgba(245,158,11,0.12),transparent_24%),linear-gradient(135deg,#082f2b_0%,#115e59_58%,#0f766e_100%)]"></div>
                <div className="absolute inset-0 -z-10 opacity-[0.07]" style={{ backgroundImage: "linear-gradient(rgba(255,255,255,.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.5) 1px, transparent 1px)", backgroundSize: "48px 48px" }}></div>
                <div className="mx-auto grid min-h-[590px] max-w-7xl items-center gap-12 px-5 py-16 lg:grid-cols-[1.15fr_0.85fr] lg:px-8">
                    <div className="max-w-2xl">
                        <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-xs font-bold uppercase tracking-[0.16em] text-teal-50 backdrop-blur-md">
                            <span className="h-2 w-2 rounded-full bg-amber-300 shadow-[0_0_12px_rgba(252,211,77,.8)]"></span>
                            Trusted pharmaceutical distribution
                        </div>
                        <h1 className="text-4xl font-bold leading-[1.08] tracking-tight text-white md:text-6xl">
                            Reliable medicines.<br />
                            <span className="text-amber-300">Timely delivery.</span>
                        </h1>
                        <p className="mt-6 max-w-xl text-base leading-7 text-teal-50/80 md:text-lg">
                            Supporting hospitals, pharmacies, and healthcare professionals across West Bengal with quality products and dependable service.
                        </p>
                        <div className="mt-8 flex flex-wrap gap-3">
                            <a href="#contact" className="rounded-xl bg-amber-300 px-5 py-3 text-sm font-bold text-teal-950 shadow-[0_14px_35px_rgba(252,211,77,.18)] hover:bg-amber-200">Request a call</a>
                            <LinkOrAnchor />
                        </div>
                        <div className="mt-10 grid grid-cols-4 gap-3 border-t border-white/15 pt-5">
                            <Metric value="50+" label="Years of experience" />
                            <Metric value={companyDirectory.length} label="Trusted firms" />
                            <Metric value={totalCompanies} label="Number of Companies" />
                            <Metric value="100%" label="Customer focus" />
                        </div>
                    </div>
                    <div className="relative mx-auto w-full max-w-md">
                        <div className="absolute -inset-5 rounded-[2.2rem] border border-amber-200/10 bg-white/5 blur-sm"></div>
                        <div className="relative rounded-[2rem] border border-white/15 bg-white/10 p-4 shadow-[0_30px_80px_rgba(2,44,34,.38)] backdrop-blur-xl">
                            <img src="/assets/Maa%20Kali.png" alt="Maa Kali" className="aspect-square w-full rounded-[1.4rem] border border-amber-200/70 bg-amber-50 object-contain p-3 shadow-xl" />
                        </div>
                    </div>
                </div>
            </section>

            {/* <section id="firms" className="relative overflow-hidden border-y border-teal-900/10 bg-white px-5 py-16 lg:px-8">
                <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_10%_0%,rgba(20,184,166,.08),transparent_25rem),radial-gradient(circle_at_95%_100%,rgba(245,158,11,.08),transparent_24rem)]"></div>
                <div className="relative mx-auto max-w-7xl">
                    <div className="mx-auto max-w-2xl text-center">
                        <p className="text-sm font-bold uppercase tracking-[0.18em] text-emerald-700">Who we are</p>
                        <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#12362f] md:text-4xl">Our Firms</h2>
                        <p className="mt-3 text-sm leading-6 text-slate-600">Three trusted distribution firms, working together to keep healthcare products accessible.</p>
                    </div>
                    <div className="mt-8 grid gap-4 md:grid-cols-3">
                        {companyDirectory.map((firm) => (
                            <FirmCard
                                key={firm.id}
                                firm={firm}
                                isActive={selectedFirm?.id === firm.id}
                                onSelect={setSelectedFirmId}
                            />
                        ))}
                    </div>
                </div>
            </section> */}

            <section id="about" aria-labelledby="about-heading" className="relative overflow-hidden bg-[linear-gradient(135deg,#f3faf7_0%,#ffffff_55%,#fff9ec_100%)] px-5 py-20 lg:px-8">
                <div className="pointer-events-none absolute -right-32 top-0 h-96 w-96 rounded-full bg-teal-100/40 blur-3xl"></div>
                <div className="relative mx-auto grid max-w-7xl items-start gap-8 lg:grid-cols-[0.82fr_1.18fr] lg:gap-12">
                    <div>
                        <p className="text-sm font-bold uppercase tracking-[0.18em] text-emerald-700">About our business</p>
                        <h2 id="about-heading" className="mt-3 text-3xl font-bold tracking-tight text-[#12362f] md:text-4xl">Built on trust.<br className="hidden sm:block" /> Driven by care.</h2>
                        <p className="mt-4 max-w-xl text-sm leading-7 text-slate-600">
                            We connect healthcare providers with dependable pharmaceutical distribution. Choose a firm to learn more about its role and partner network.
                        </p>

                        <div className="mt-7 grid gap-3" aria-label="Select a firm to learn more">
                            {companyDirectory.map((firm) => (
                                <button
                                    type="button"
                                    key={firm.id}
                                    onClick={() => setSelectedFirmId(firm.id)}
                                    aria-pressed={selectedFirm?.id === firm.id}
                                    className={`flex w-full items-center gap-3 rounded-xl border p-3 text-left transition ${selectedFirm?.id === firm.id ? "border-teal-700 bg-white shadow-md ring-2 ring-teal-700/10" : "border-slate-200/80 bg-white/70 hover:border-teal-300 hover:bg-white"}`}
                                >
                                    <img src={firm.logo} alt="" className="h-12 w-12 shrink-0 rounded-lg border border-slate-100 bg-white object-contain p-1" />
                                    <span className="min-w-0 flex-1">
                                        <span className="block text-sm font-bold text-slate-800">{firm.name}</span>
                                        <span className="mt-0.5 block text-xs text-slate-500">{firm.companies.length} partner companies</span>
                                    </span>
                                    <i className={`fas fa-chevron-right text-xs ${selectedFirm?.id === firm.id ? "text-teal-700" : "text-slate-300"}`} aria-hidden="true"></i>
                                </button>
                            ))}
                        </div>
                    </div>

                    {selectedFirm && (
                        <article className="overflow-hidden rounded-3xl border border-teal-900/10 bg-white shadow-[0_24px_70px_rgba(15,118,110,.12)]">
                            <div className="relative overflow-hidden bg-[linear-gradient(135deg,#0b3832_0%,#115e59_100%)] p-6 text-white sm:p-8">
                                <div className="pointer-events-none absolute -right-12 -top-20 h-56 w-56 rounded-full border border-white/10"></div>
                                <div className="relative flex items-center gap-4">
                                    <img src={selectedFirm.logo} alt={`${selectedFirm.name} logo`} className="h-20 w-20 shrink-0 rounded-2xl border border-white/30 bg-white object-contain p-2 shadow-lg" />
                                    <div className="min-w-0">
                                        <p className="text-xs font-bold uppercase tracking-[0.16em] text-amber-200">Our distribution firms</p>
                                        <h3 className="mt-1 text-xl font-bold leading-7 sm:text-2xl">{selectedFirm.name}</h3>
                                    </div>
                                </div>
                            </div>

                            <div className="p-6 sm:p-8">
                                <p className="text-sm leading-7 text-slate-600">{firmDescriptions[selectedFirm.id] || "Part of our trusted pharmaceutical distribution network, serving healthcare providers with dependable service."}</p>

                                <div className="mt-5 flex items-center gap-3 rounded-xl border border-teal-100 bg-teal-50/70 p-4">
                                    <span className="grid h-11 w-11 place-items-center rounded-lg bg-white text-lg font-extrabold text-teal-800 shadow-sm">{selectedFirm.companies.length}</span>
                                    <span>
                                        <span className="block text-sm font-bold text-slate-800">Partner companies</span>
                                        <span className="mt-0.5 block text-xs text-slate-500">Listed in this firm’s directory</span>
                                    </span>
                                </div>

                                <div className="mt-5 grid gap-3 sm:grid-cols-3">
                                    <ServiceLabel icon="fa-boxes-stacked" title="Wide range" />
                                    <ServiceLabel icon="fa-truck-fast" title="Reliable delivery" />
                                    <ServiceLabel icon="fa-handshake" title="Trusted service" />
                                </div>

                                <div className="mt-6 flex flex-wrap gap-3">
                                    <Link to="/articals" state={{ firmId: selectedFirm.id }} className="inline-flex items-center gap-2 rounded-xl border border-teal-200 bg-teal-50 px-4 py-3 text-sm font-bold text-teal-900 transition hover:border-teal-300 hover:bg-teal-100">
                                        Read firm details <i className="fas fa-book-open text-xs" aria-hidden="true"></i>
                                    </Link>
                                    <a href="#partner-companies" className="inline-flex items-center gap-2 rounded-xl bg-teal-800 px-4 py-3 text-sm font-bold text-white transition hover:bg-teal-900">
                                        Explore partner companies <i className="fas fa-arrow-right text-xs" aria-hidden="true"></i>
                                    </a>
                                    <a href="#contact" className="inline-flex items-center gap-2 rounded-xl border border-slate-200 px-4 py-3 text-sm font-bold text-slate-700 transition hover:border-teal-300 hover:text-teal-800">
                                        Contact us
                                    </a>
                                </div>
                            </div>
                        </article>
                    )}
                </div>
            </section>

            <section id="companies" className="scroll-mt-20 bg-[#f7f9f8] px-5 py-16 lg:px-8">
                <div className="mx-auto max-w-7xl">
                    <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
                        <div>
                            <p className="text-sm font-bold uppercase tracking-[0.18em] text-emerald-700">Our partners</p>
                            <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#12362f] md:text-4xl">Pharmaceutical companies</h2>
                            <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-600">Explore the companies represented by each of our distribution firms.</p>
                        </div>
                        <input
                            type="search"
                            value={companySearch}
                            onChange={(event) => setCompanySearch(event.target.value)}
                            placeholder="Search companies"
                            aria-label="Search partner companies"
                            className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 outline-none placeholder:text-slate-400 focus:border-teal-700 focus:ring-2 focus:ring-teal-700/10 md:max-w-xs"
                        />
                    </div>

                    <div className="mt-7 flex flex-wrap gap-2" aria-label="Filter companies by firm">
                        {companyDirectory.map((firm) => (
                            <button
                                type="button"
                                key={firm.id}
                                aria-pressed={selectedFirm?.id === firm.id}
                                onClick={() => { setSelectedFirmId(firm.id); setCompanySearch(""); }}
                                className={`rounded-xl border px-4 py-2.5 text-sm font-bold transition ${selectedFirm?.id === firm.id ? "border-teal-800 bg-teal-800 text-white shadow-sm" : "border-slate-200 bg-white text-slate-700 hover:border-teal-300 hover:text-teal-800"}`}
                            >
                                {firm.name}
                                <span className={`ml-2 rounded-full px-2 py-0.5 text-xs ${selectedFirm?.id === firm.id ? "bg-white/15 text-white" : "bg-slate-100 text-slate-500"}`}>
                                    {firm.companies.length}
                                </span>
                            </button>
                        ))}
                    </div>

                    {visibleCompanies.length > 0 ? (
                        <div className="mt-6 grid grid-cols-3 gap-3 sm:grid-cols-4 lg:grid-cols-6">
                            {visibleCompanies.map((company) => <CompanyCard key={company.id} company={company} />)}
                        </div>
                    ) : (
                        <div className="mt-6 rounded-2xl border border-dashed border-slate-300 bg-white px-5 py-12 text-center">
                            <i className="fas fa-building-circle-exclamation text-3xl text-slate-300"></i>
                            <p className="mt-3 font-bold text-slate-700">
                                {selectedFirm?.companies.length ? "No matching companies found" : "No company found for this firm"}
                            </p>
                            <p className="mt-1 text-sm text-slate-500">
                                {selectedFirm?.companies.length ? "Try another search." : "Company listings will appear here when they are added."}
                            </p>
                        </div>
                    )}
                </div>
            </section>
            
            <section id="contact" className="relative overflow-hidden bg-[#0b2421] py-20 text-white">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_15%_20%,rgba(45,212,191,.16),transparent_22rem),radial-gradient(circle_at_90%_100%,rgba(245,158,11,.10),transparent_22rem)]"></div>
                <div className="relative mx-auto grid max-w-7xl gap-10 px-5 lg:grid-cols-[0.8fr_1.2fr] lg:px-8">
                    <div>
                        <p className="text-sm font-bold uppercase tracking-[0.18em] text-amber-300">Get in touch</p>
                        <h2 className="mt-3 text-3xl font-bold text-white">How can we help?</h2>
                        <p className="mt-4 leading-7 text-teal-50/70">Send an enquiry and your email app will open with a prepared message.</p>
                        <a href="tel:+918016327633" className="mt-6 flex items-center gap-3 font-semibold text-white"><span className="grid h-10 w-10 place-items-center rounded-lg border border-white/10 bg-white/10 text-amber-300"><i className="fas fa-phone"></i></span>+91 8016327633</a>
                    </div>
                    <form ref={formRef} onSubmit={sendEmail} className="grid gap-4 rounded-3xl border border-white/60 bg-white p-5 shadow-2xl md:p-7">
                        <div className="grid gap-4 sm:grid-cols-2">
                            <label className="grid gap-2 text-sm font-semibold text-slate-700">
                                Your name
                                <input type="text" name="user_name" placeholder="Enter your name" required autoComplete="name" className="contact-form-field" style={{ backgroundColor: "#ffffff", color: "#0f172a", WebkitTextFillColor: "#0f172a" }} />
                            </label>
                            <label className="grid gap-2 text-sm font-semibold text-slate-700">
                                Email address
                                <input type="email" name="user_email" placeholder="Enter your email" required autoComplete="email" className="contact-form-field" style={{ backgroundColor: "#ffffff", color: "#0f172a", WebkitTextFillColor: "#0f172a" }} />
                            </label>
                        </div>
                        <label className="grid gap-2 text-sm font-semibold text-slate-700">
                            Message
                            <textarea name="message" rows="5" placeholder="Tell us how we can help" required className="contact-form-field resize-y" style={{ backgroundColor: "#ffffff", color: "#0f172a", WebkitTextFillColor: "#0f172a" }}></textarea>
                        </label>
                        <button type="submit" className="rounded-xl bg-amber-300 px-5 py-3 text-sm font-bold text-teal-950 shadow-[0_12px_30px_rgba(252,211,77,.12)] hover:bg-amber-200">Send enquiry</button>
                        {sent && <p className="text-sm font-medium text-emerald-800">Your email application should open shortly.</p>}
                    </form>
                </div>
            </section>
        </main>

        {!isPageLoading && <HelpAssistant />}
        </>
    );
}