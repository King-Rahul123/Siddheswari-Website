import { useEffect, useMemo, useRef, useState } from "react";
import {
    COMPANY_DIRECTORY_UPDATED_EVENT,
    MAX_DIRECTORY_LOGO_SIZE,
    readCompanyDirectory,
    saveCompanyDirectory,
} from "../../data/companyDirectory";
import AddFirmPopup from "../Popup/AddFirmPopup";

function getInitials(name) {
    return name
        .split(/\s+/)
        .filter(Boolean)
        .slice(0, 2)
        .map((word) => word[0])
        .join("")
        .toUpperCase();
}

function CompanyLogo({ name, logo, size = "h-11 w-11" }) {
    if (logo) {
        return <img src={logo} alt={`${name} logo`} className={`${size} shrink-0 rounded-lg border border-slate-200 bg-white object-contain p-1`} />;
    }

    return (
        <span aria-label={`${name} logo not uploaded`} className={`${size} grid shrink-0 place-items-center rounded-lg border border-teal-100 bg-teal-50 text-xs font-extrabold text-teal-800`}>
            {getInitials(name)}
        </span>
    );
}

export default function CompanyDirectory() {
    const [directory, setDirectory] = useState(readCompanyDirectory);
    const [selectedFirmId, setSelectedFirmId] = useState("");
    const [companyName, setCompanyName] = useState("");
    const [logoFile, setLogoFile] = useState(null);
    const [status, setStatus] = useState("");
    const [error, setError] = useState("");
    const [showAddFirmPopup, setShowAddFirmPopup] = useState(false);
    const [editingFirm, setEditingFirm] = useState(null);
    const fileInputRef = useRef(null);

    useEffect(() => {
        const refreshDirectory = () => setDirectory(readCompanyDirectory());
        window.addEventListener(COMPANY_DIRECTORY_UPDATED_EVENT, refreshDirectory);
        window.addEventListener("storage", refreshDirectory);
        return () => {
            window.removeEventListener(COMPANY_DIRECTORY_UPDATED_EVENT, refreshDirectory);
            window.removeEventListener("storage", refreshDirectory);
        };
    }, []);

    const selectedFirm = useMemo(
        () => directory.find((firm) => firm.id === selectedFirmId) || directory[0],
        [directory, selectedFirmId],
    );

    const updateDirectory = (nextDirectory, message) => {
        try {
            saveCompanyDirectory(nextDirectory);
        } catch (storageError) {
            if (storageError?.name === "QuotaExceededError" || storageError?.name === "NS_ERROR_DOM_QUOTA_REACHED") {
                setStatus("");
                setError("This browser's local storage is full. Use smaller logo images or remove unused companies, then try again.");
                return false;
            }
            throw storageError;
        }
        setDirectory(nextDirectory);
        setStatus(message);
        setError("");
        return true;
    };

    const handleSaveFirm = (firmDetails) => {
        const normalizedName = String(firmDetails.name || "").trim();
        if (directory.some((firm) => (
            firm.id !== editingFirm?.id &&
            firm.name.toLowerCase() === normalizedName.toLowerCase()
        ))) {
            return "A firm with that name is already in the directory.";
        }

        if (editingFirm) {
            const updatedFirm = {
                ...editingFirm,
                ...firmDetails,
                id: editingFirm.id,
                name: normalizedName,
                logo: firmDetails.logo || editingFirm.logo || "",
                companies: editingFirm.companies,
            };
            const nextDirectory = directory.map((firm) => (
                firm.id === editingFirm.id ? updatedFirm : firm
            ));
            if (!updateDirectory(nextDirectory, `${normalizedName} details updated.`)) {
                return "Firm details could not be saved. Check browser storage and try again.";
            }
            return "";
        }

        const newFirm = {
            ...firmDetails,
            id: `firm-${Date.now().toString(36)}`,
            name: normalizedName,
            logo: firmDetails.logo || "",
            companies: [],
        };
        const nextDirectory = [...directory, newFirm];
        if (!updateDirectory(nextDirectory, `${normalizedName} added to the directory.`)) {
            return "The firm could not be saved. Check browser storage and try again.";
        }

        setSelectedFirmId(newFirm.id);
        return "";
    };

    const readLogoFile = (file, onRead) => {
        if (!file) {
            setError("Choose a company logo image first.");
            return;
        }
        if (!file.type.startsWith("image/")) {
            setError("The company logo must be an image file.");
            return;
        }
        if (file.size > MAX_DIRECTORY_LOGO_SIZE) {
            setError("Choose a logo smaller than 200 KB so it can be saved in this browser preview.");
            return;
        }

        const reader = new FileReader();
        reader.onload = () => {
            if (typeof reader.result !== "string") {
                setError("The selected logo could not be read. Please choose another image.");
                return;
            }
            onRead(reader.result);
        };
        reader.onerror = () => setError("The selected logo could not be read. Please choose another image.");
        reader.readAsDataURL(file);
    };

    const handleAddCompany = (event) => {
        event.preventDefault();
        const normalizedName = companyName.trim();
        if (!selectedFirm || !normalizedName) {
            setError("Select a firm and enter a company name.");
            return;
        }
        if (selectedFirm.companies.some((company) => company.name.toLowerCase() === normalizedName.toLowerCase())) {
            setError("This company is already listed under the selected firm.");
            return;
        }

        readLogoFile(logoFile, (logo) => {
            const company = {
                id: `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`,
                name: normalizedName,
                logo,
            };
            const nextDirectory = directory.map((firm) => (
                firm.id === selectedFirm.id
                    ? { ...firm, companies: [...firm.companies, company] }
                    : firm
            ));
            if (updateDirectory(nextDirectory, `${normalizedName} added to ${selectedFirm.name}.`)) {
                setCompanyName("");
                setLogoFile(null);
                if (fileInputRef.current) fileInputRef.current.value = "";
            }
        });
    };

    const handleReplaceLogo = (companyId, event) => {
        const file = event.target.files?.[0];
        readLogoFile(file, (logo) => {
            const nextDirectory = directory.map((firm) => (
                firm.id === selectedFirm.id
                    ? {
                        ...firm,
                        companies: firm.companies.map((company) => (
                            company.id === companyId ? { ...company, logo } : company
                        )),
                    }
                    : firm
            ));
            const company = selectedFirm.companies.find((item) => item.id === companyId);
            updateDirectory(nextDirectory, `Logo updated for ${company.name}.`);
            event.target.value = "";
        });
    };

    const handleRemoveCompany = (companyId) => {
        const company = selectedFirm.companies.find((item) => item.id === companyId);
        const nextDirectory = directory.map((firm) => (
            firm.id === selectedFirm.id
                ? { ...firm, companies: firm.companies.filter((item) => item.id !== companyId) }
                : firm
        ));
        updateDirectory(nextDirectory, `${company.name} removed from ${selectedFirm.name}.`);
    };

    return (
        <main className="mx-auto mt-6 max-w-7xl pb-20 md:mt-10">
            <header className="mb-6 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm md:p-7">
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-teal-700">Admin tools</p>
                <div className="mt-2 flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                    <div>
                        <h1 className="flex items-center gap-3 text-2xl font-bold text-slate-900 md:text-3xl">
                            <i className="fas fa-building text-teal-700" aria-hidden="true"></i>Company Directory
                        </h1>
                        <p className="mt-2 max-w-3xl text-sm leading-6 text-slate-600">
                            Add pharmaceutical companies and their logos under the correct firm. The public homepage updates from this directory.
                        </p>
                    </div>
                    <button
                        type="button"
                        onClick={() => {
                            setEditingFirm(null);
                            setShowAddFirmPopup(true);
                        }}
                        className="inline-flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-xl bg-teal-800 px-5 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-teal-900 focus:outline-none focus:ring-4 focus:ring-teal-200"
                    >
                        <i className="fas fa-plus" aria-hidden="true"></i>
                        Add firm
                    </button>
                </div>
                <p className="mt-3 rounded-lg bg-amber-50 px-3 py-2 text-xs leading-5 text-amber-900">
                    Preview mode: directory data and uploaded logos are saved in this browser only.
                </p>
            </header>

            {showAddFirmPopup && (
                <AddFirmPopup
                    firm={editingFirm}
                    onClose={() => {
                        setShowAddFirmPopup(false);
                        setEditingFirm(null);
                    }}
                    onSave={handleSaveFirm}
                />
            )}

            {status && <p role="status" className="mb-4 rounded-xl border border-emerald-200 bg-emerald-50 p-3 text-sm font-medium text-emerald-800">{status}</p>}
            {error && <p role="alert" className="mb-4 rounded-xl border border-red-200 bg-red-50 p-3 text-sm font-medium text-red-800">{error}</p>}

            <section className="mb-6 grid gap-3 sm:grid-cols-3" aria-label="Select firm">
                {directory.map((firm) => (
                    <button
                        type="button"
                        key={firm.id}
                        onClick={() => { setSelectedFirmId(firm.id); setError(""); setStatus(""); }}
                        aria-pressed={selectedFirm.id === firm.id}
                        className={`flex items-center gap-3 rounded-2xl border p-4 text-left shadow-sm transition ${selectedFirm.id === firm.id ? "border-teal-700 bg-teal-50 ring-2 ring-teal-700/10" : "border-slate-200 bg-white hover:border-teal-300"}`}
                    >
                        <CompanyLogo name={firm.name} logo={firm.logo} />
                        <span className="min-w-0 flex-1">
                            <span className="block text-sm font-bold text-slate-900">{firm.name}</span>
                            <span className="mt-1 block text-xs text-slate-500">{firm.companies.length} companies</span>
                        </span>
                        {selectedFirm.id === firm.id && <i className="fas fa-circle-check text-teal-700"></i>}
                    </button>
                ))}
            </section>

            <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)]">
                <form onSubmit={handleAddCompany} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm md:p-6">
                    <h2 className="text-lg font-bold text-slate-900">Add company to {selectedFirm.name}</h2>
                    <p className="mt-1 text-sm text-slate-500">The company will appear in this firm’s section on the homepage.</p>

                    <label className="mt-5 grid gap-1.5 text-sm font-semibold text-slate-700">
                        Company name
                        <input value={companyName} onChange={(event) => setCompanyName(event.target.value)} required maxLength={100} placeholder="e.g. Example Pharmaceuticals" className="rounded-xl border border-slate-300 px-3 py-2.5 font-normal text-slate-900 outline-none placeholder:text-slate-400 focus:border-teal-700 focus:ring-2 focus:ring-teal-700/10" />
                    </label>

                    <label className="mt-4 grid gap-1.5 text-sm font-semibold text-slate-700">
                        Company logo
                        <input ref={fileInputRef} type="file" accept="image/*" required onChange={(event) => setLogoFile(event.target.files?.[0] || null)} className="w-full rounded-xl border border-slate-300 bg-white p-2 text-sm text-slate-600 file:mr-3 file:rounded-lg file:border-0 file:bg-teal-50 file:px-3 file:py-2 file:font-semibold file:text-teal-800" />
                    </label>
                    <p className="mt-2 text-xs leading-5 text-slate-500">Image files up to 200 KB are supported in this browser preview.</p>

                    <button type="submit" className="mt-5 w-full rounded-xl bg-teal-800 px-4 py-3 text-sm font-bold text-white hover:bg-teal-900">
                        <i className="fas fa-plus mr-2"></i>Add company
                    </button>
                </form>

                <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm md:p-6">
                    <div className="flex items-start justify-between gap-3">
                        <div>
                            <h2 className="text-lg font-bold text-slate-900">{selectedFirm.name}</h2>
                            <p className="mt-1 text-sm text-slate-500">Companies and their uploaded logo marks</p>
                        </div>
                        <div className="flex items-center gap-2">
                            <span className="rounded-full bg-teal-50 px-3 py-1 text-sm font-bold text-teal-800">{selectedFirm.companies.length}</span>
                            <button
                                type="button"
                                onClick={() => {
                                    setEditingFirm(selectedFirm);
                                    setShowAddFirmPopup(true);
                                    setError("");
                                }}
                                className="inline-flex min-h-9 items-center gap-2 rounded-lg border border-slate-200 px-3 py-2 text-sm font-semibold text-slate-700 transition hover:border-teal-300 hover:bg-teal-50 hover:text-teal-800 focus:outline-none focus:ring-4 focus:ring-teal-100"
                            >
                                <i className="fas fa-pen" aria-hidden="true"></i>
                                Edit firm
                            </button>
                        </div>
                    </div>

                    {selectedFirm.companies.length === 0 ? (
                        <div className="mt-6 rounded-xl border border-dashed border-slate-300 px-5 py-10 text-center">
                            <i className="fas fa-building-circle-exclamation text-2xl text-slate-300"></i>
                            <p className="mt-3 font-semibold text-slate-700">No company found</p>
                            <p className="mt-1 text-sm text-slate-500">Add the first company and logo for this firm.</p>
                        </div>
                    ) : (
                        <ul className="mt-5 max-h-[34rem] divide-y divide-slate-100 overflow-y-auto">
                            {selectedFirm.companies.map((company) => (
                                <li key={company.id} className="flex items-center gap-3 py-3">
                                    <CompanyLogo name={company.name} logo={company.logo} />
                                    <span className="min-w-0 flex-1 text-sm font-semibold text-slate-800">{company.name}</span>
                                    <label className="cursor-pointer rounded-lg border border-slate-200 px-2.5 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-50">
                                        <span className="sr-only">Replace {company.name} logo</span>
                                        <i className="fas fa-image mr-1"></i>Logo
                                        <input type="file" accept="image/*" onChange={(event) => handleReplaceLogo(company.id, event)} className="sr-only" />
                                    </label>
                                    <button type="button" onClick={() => handleRemoveCompany(company.id)} aria-label={`Remove ${company.name}`} className="grid h-9 w-9 place-items-center rounded-lg text-slate-400 hover:bg-red-50 hover:text-red-600">
                                        <i className="fas fa-trash"></i>
                                    </button>
                                </li>
                            ))}
                        </ul>
                    )}
                </section>
            </div>
        </main>
    );
}
