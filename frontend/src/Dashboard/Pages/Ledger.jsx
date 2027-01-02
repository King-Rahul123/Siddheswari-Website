import { useEffect, useMemo, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import AddShopPopup from "../Popup/AddShopPopup";
import { addPartyLedgerEntry, readPartyLedger } from "../../data/partyLedger";

const PARTY_LEDGER_DATA = [
    {
        id: "U1023",
        shop: "HealthCare Store",
        phone: "9876543210",
        address: "Kolkata",
        outstanding: 12500,
        remarks: "Due",
    },
    {
        id: "U1044",
        shop: "Wellness Hub",
        phone: "9123456780",
        address: "Howrah",
        outstanding: 0,
        remarks: "Paid",
    },
    {
        id: "U1045",
        shop: "Wellness Hubs",
        phone: "9123456760",
        address: "Howrah",
        outstanding: 7800,
        remarks: "Overdue",
    },
];

const getStatusBadgeClass = (status) => {
    switch (status) {
        case "Paid":
            return "bg-green-100 text-green-700";
        case "Overdue":
            return "bg-red-200 text-red-700";
        case "Due":
        default:
            return "bg-amber-100 text-amber-700";
    }
};

const normalizeRemark = (remark) => {
    if (!remark) return "";
    const status = String(remark).toLowerCase();
    if (status.includes("paid")) return "Paid";
    if (status.includes("over")) return "Overdue";
    if (status.includes("due")) return "Due";
    return String(remark).charAt(0).toUpperCase() + String(remark).slice(1);
};

const getPartyStatus = (party) => {
    if (Number(party.outstanding || 0) <= 0) return "Paid";
    return normalizeRemark(party.remarks) === "Overdue" ? "Overdue" : "Due";
};

const formatAmount = (amount) =>
    `₹${Number(amount || 0).toLocaleString("en-IN")}`;

export default function Ledger() {
    const [search, setSearch] = useState("");
    const [statusFilter, setStatusFilter] = useState("all");
    const [selectedIndex, setSelectedIndex] = useState(0);
    const [partyLedger, setPartyLedger] = useState(() => [
        ...PARTY_LEDGER_DATA,
        ...readPartyLedger(),
    ]);
    const [showAddLedgerPopup, setShowAddLedgerPopup] = useState(false);
    const searchInputRef = useRef(null);
    const navigate = useNavigate();

    useEffect(() => {
        searchInputRef.current?.focus();
    }, []);

    const filteredPartyLedger = useMemo(() => {
        const query = search.toLowerCase();
        return partyLedger.filter((party) => {
            const matchesSearch = [
                ...Object.values(party),
                getPartyStatus(party),
            ].some((value) => String(value || "").toLowerCase().includes(query));
            const matchesStatus =
                statusFilter === "all" || getPartyStatus(party) === statusFilter;
            return matchesSearch && matchesStatus;
        });
    }, [partyLedger, search, statusFilter]);

    const partyOutstandingTotal = useMemo(
        () =>
            partyLedger.reduce(
                (sum, party) => sum + Number(party.outstanding || 0),
                0
            ),
        [partyLedger]
    );

    const partiesWithBalance = partyLedger.filter(
        (party) => Number(party.outstanding || 0) > 0
    ).length;

    const handleAddLedger = (entry) => {
        const newEntry = addPartyLedgerEntry(entry);
        setPartyLedger((currentLedger) => [...currentLedger, newEntry]);
    };

    const openPartyLedger = (party) => {
        navigate(`/dashboard/ledger/${party.id}`, { state: { shop: party } });
    };

    const moveSelection = (direction) => {
        setSelectedIndex((currentIndex) =>
            Math.min(
                Math.max(currentIndex + direction, 0),
                Math.max(filteredPartyLedger.length - 1, 0)
            )
        );
        searchInputRef.current?.focus();
    };

    const handleSearchKeyDown = (event) => {
        if (event.key === "ArrowDown") {
            event.preventDefault();
            moveSelection(1);
        } else if (event.key === "ArrowUp") {
            event.preventDefault();
            moveSelection(-1);
        } else if (event.key === "Enter" && filteredPartyLedger[selectedIndex]) {
            event.preventDefault();
            openPartyLedger(filteredPartyLedger[selectedIndex]);
        }
    };

    return (
        <main className="min-h-screen mt-6 mb-24 md:my-10 md:px-6 md:mb-0">
            <header className="mb-6 flex flex-col gap-4 rounded-2xl bg-gradient-to-r from-teal-800 to-emerald-700 px-5 py-6 text-white shadow-lg sm:flex-row sm:items-center sm:justify-between md:px-8">
                <div>
                    <p className="mb-1 text-xs font-semibold uppercase tracking-[0.18em] text-teal-100">
                        Accounts
                    </p>
                    <h1 className="text-2xl font-bold md:text-3xl">Party Ledger</h1>
                    <p className="mt-2 max-w-xl text-sm text-teal-50">
                        Type to find a shop. Use the up and down arrows to select one.
                    </p>
                </div>
                <button
                    type="button"
                    onClick={() => setShowAddLedgerPopup(true)}
                    className="inline-flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-xl bg-white px-5 py-3 font-semibold text-teal-800 shadow-sm transition hover:bg-teal-50 focus:outline-none focus:ring-4 focus:ring-white/40"
                >
                    <i className="fas fa-plus" aria-hidden="true"></i>
                    Add Ledger
                </button>
            </header>

            <section aria-label="Party ledger summary" className="mb-6 grid gap-4 sm:grid-cols-2">
                <div className="flex items-center gap-4 rounded-2xl border border-teal-100 bg-white p-5 shadow-sm">
                    <div className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-teal-50 text-xl text-teal-700">
                        <i className="fas fa-store" aria-hidden="true"></i>
                    </div>
                    <div>
                        <p className="text-sm font-medium text-slate-500">Shops in ledger</p>
                        <p className="text-2xl font-bold text-slate-900">{partyLedger.length}</p>
                    </div>
                </div>
                <div className="flex items-center gap-4 rounded-2xl border border-amber-100 bg-white p-5 shadow-sm">
                    <div className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-amber-50 text-xl text-amber-700">
                        <i className="fas fa-wallet" aria-hidden="true"></i>
                    </div>
                    <div>
                        <p className="text-sm font-medium text-slate-500">Total amount to collect</p>
                        <p className="text-2xl font-bold text-slate-900">{formatAmount(partyOutstandingTotal)}</p>
                        <p className="text-xs text-slate-500">{partiesWithBalance} {partiesWithBalance === 1 ? "shop has" : "shops have"} an unpaid balance</p>
                    </div>
                </div>
            </section>

            <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
                <div className="border-b border-slate-100 px-5 py-5 md:px-6">
                    <h2 className="text-lg font-bold text-slate-900">Your shops</h2>
                    <p className="mt-1 text-sm text-slate-500">
                        Search any shop detail, balance, or payment status.
                    </p>
                    <div className="mt-4 grid gap-3 md:grid-cols-[minmax(0,1fr)_220px_auto]">
                        <div className="flex gap-2">
                            <div className="relative min-w-0 flex-1">
                            <label htmlFor="party-ledger-search" className="sr-only">Search shops</label>
                            <i className="fas fa-search absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" aria-hidden="true"></i>
                            <input
                                id="party-ledger-search"
                                ref={searchInputRef}
                                type="search"
                                placeholder="Search anything in the ledger..."
                                value={search}
                                onChange={(event) => {
                                    setSearch(event.target.value);
                                    setSelectedIndex(0);
                                }}
                                onKeyDown={handleSearchKeyDown}
                                className="min-h-11 w-full rounded-xl border border-slate-300 bg-slate-50 py-2 pl-10 pr-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-teal-600 focus:bg-white focus:ring-4 focus:ring-teal-100"
                            />
                            </div>
                            <div className="flex shrink-0 gap-1">
                                <button
                                    type="button"
                                    aria-label="Select previous shop"
                                    title="Previous shop (Up arrow)"
                                    onClick={() => moveSelection(-1)}
                                    disabled={selectedIndex <= 0 || filteredPartyLedger.length === 0}
                                    className="min-h-11 min-w-11 rounded-xl border border-slate-300 text-slate-600 hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-40"
                                >
                                    <i className="fas fa-chevron-up" aria-hidden="true"></i>
                                </button>
                                <button
                                    type="button"
                                    aria-label="Select next shop"
                                    title="Next shop (Down arrow)"
                                    onClick={() => moveSelection(1)}
                                    disabled={selectedIndex >= filteredPartyLedger.length - 1}
                                    className="min-h-11 min-w-11 rounded-xl border border-slate-300 text-slate-600 hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-40"
                                >
                                    <i className="fas fa-chevron-down" aria-hidden="true"></i>
                                </button>
                            </div>
                        </div>
                        <div>
                            <label htmlFor="party-ledger-status" className="sr-only">Filter by payment status</label>
                            <select
                                id="party-ledger-status"
                                value={statusFilter}
                                onChange={(event) => {
                                    setStatusFilter(event.target.value);
                                    setSelectedIndex(0);
                                }}
                                className="min-h-11 w-full rounded-xl border border-slate-300 bg-white px-3 text-sm text-slate-700 outline-none focus:border-teal-600 focus:ring-4 focus:ring-teal-100"
                            >
                                <option value="all">All payment statuses</option>
                                <option value="Due">Balance due</option>
                                <option value="Overdue">Overdue</option>
                                <option value="Paid">Paid in full</option>
                            </select>
                        </div>
                    </div>
                    <p className="mt-3 text-xs text-slate-500" aria-live="polite">
                        Showing {filteredPartyLedger.length} of {partyLedger.length} shops
                    </p>
                </div>

                {showAddLedgerPopup && (
                    <AddShopPopup
                        onClose={() => setShowAddLedgerPopup(false)}
                        onRegister={handleAddLedger}
                    />
                )}

                {filteredPartyLedger.length === 0 ? (
                    <div className="px-5 py-14 text-center md:px-8">
                        <div className="mx-auto mb-4 grid h-14 w-14 place-items-center rounded-full bg-slate-100 text-xl text-slate-500">
                            <i className="fas fa-search" aria-hidden="true"></i>
                        </div>
                        <h3 className="font-semibold text-slate-900">No matching shops</h3>
                        <p className="mx-auto mt-1 max-w-md text-sm text-slate-500">
                            Try a different search or payment status, or add a new shop ledger.
                        </p>
                        <button
                            type="button"
                            onClick={() => {
                                setSearch("");
                                setStatusFilter("all");
                                setSelectedIndex(0);
                            }}
                            className="mt-4 rounded-lg px-4 py-2 text-sm font-semibold text-teal-800 hover:bg-teal-50 focus:outline-none focus:ring-4 focus:ring-teal-100"
                        >
                            Clear filters
                        </button>
                    </div>
                ) : (
                    <>
                        <div className="space-y-3 p-4 md:hidden">
                            {filteredPartyLedger.map((party, index) => {
                                const status = getPartyStatus(party);
                                return (
                                    <article
                                        key={party.id}
                                        onClick={() => openPartyLedger(party)}
                                        onKeyDown={(event) => {
                                            if (event.target !== event.currentTarget) return;
                                            if (event.key === "Enter" || event.key === " ") {
                                                event.preventDefault();
                                                openPartyLedger(party);
                                            }
                                        }}
                                        role="button"
                                        tabIndex={0}
                                        aria-current={index === selectedIndex ? "true" : undefined}
                                        className={`cursor-pointer rounded-xl border p-4 shadow-sm focus:outline-none focus:ring-4 focus:ring-teal-100 ${index === selectedIndex ? "border-teal-500 bg-teal-50/50 ring-2 ring-teal-100" : "border-slate-200"}`}
                                    >
                                        <div className="flex items-start justify-between gap-3">
                                            <div className="min-w-0">
                                                <h3 className="break-words font-bold text-slate-900">{party.shop}</h3>
                                                <p className="mt-1 text-xs text-slate-500">ID: {party.id}</p>
                                            </div>
                                            <span className={`shrink-0 rounded-full px-2.5 py-1 text-xs font-semibold ${getStatusBadgeClass(status)}`}>
                                                {status}
                                            </span>
                                        </div>
                                        <div className="mt-4 grid grid-cols-2 gap-3 border-t border-slate-100 pt-3">
                                            <div>
                                                <p className="text-xs text-slate-500">Phone</p>
                                                <a
                                                    href={`tel:${party.phone}`}
                                                    onClick={(event) => event.stopPropagation()}
                                                    className="mt-1 inline-block font-medium text-teal-800 underline decoration-teal-300 underline-offset-2"
                                                >
                                                    {party.phone || "Not provided"}
                                                </a>
                                            </div>
                                            <div>
                                                <p className="text-xs text-slate-500">Outstanding</p>
                                                <p className="mt-1 font-bold text-slate-900">{formatAmount(party.outstanding)}</p>
                                            </div>
                                            <div className="col-span-2">
                                                <p className="text-xs text-slate-500">Address</p>
                                                <p className="mt-1 text-sm text-slate-700">{party.address || "Not provided"}</p>
                                            </div>
                                        </div>
                                    </article>
                                );
                            })}
                        </div>

                        <div className="hidden overflow-x-auto md:block">
                            <table className="w-full border-collapse text-left">
                                <thead className="bg-slate-50 text-xs font-semibold uppercase tracking-wide text-slate-500">
                                    <tr>
                                        <th scope="col" className="px-5 py-4">Shop</th>
                                        <th scope="col" className="px-5 py-4">Phone</th>
                                        <th scope="col" className="px-5 py-4">Address</th>
                                        <th scope="col" className="px-5 py-4 text-right">Outstanding</th>
                                        <th scope="col" className="px-5 py-4">Status</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-slate-100">
                                    {filteredPartyLedger.map((party, index) => {
                                        const status = getPartyStatus(party);
                                        return (
                                            <tr
                                                key={party.id}
                                                onClick={() => openPartyLedger(party)}
                                                onKeyDown={(event) => {
                                                    if (event.target !== event.currentTarget) return;
                                                    if (event.key === "Enter" || event.key === " ") {
                                                        event.preventDefault();
                                                        openPartyLedger(party);
                                                    }
                                                }}
                                                role="button"
                                                tabIndex={0}
                                                aria-current={index === selectedIndex ? "true" : undefined}
                                                className={`cursor-pointer transition focus:outline-none focus:ring-2 focus:ring-inset focus:ring-teal-600 ${index === selectedIndex ? "bg-teal-50" : "hover:bg-teal-50/40"}`}
                                            >
                                                <td className="px-5 py-4">
                                                    <p className="font-semibold text-slate-900">{party.shop}</p>
                                                    <p className="mt-1 text-xs text-slate-500">ID: {party.id}</p>
                                                </td>
                                                <td className="px-5 py-4">
                                                    <a
                                                        href={`tel:${party.phone}`}
                                                        onClick={(event) => event.stopPropagation()}
                                                        className="font-medium text-teal-800 hover:underline"
                                                    >
                                                        {party.phone || "Not provided"}
                                                    </a>
                                                </td>
                                                <td className="max-w-xs px-5 py-4 text-sm text-slate-600">{party.address || "Not provided"}</td>
                                                <td className="px-5 py-4 text-right font-bold text-slate-900">{formatAmount(party.outstanding)}</td>
                                                <td className="px-5 py-4">
                                                    <span className={`inline-flex rounded-full px-2.5 py-1 text-xs font-semibold ${getStatusBadgeClass(status)}`}>
                                                        {status}
                                                    </span>
                                                </td>
                                            </tr>
                                        );
                                    })}
                                </tbody>
                            </table>
                        </div>
                    </>
                )}
            </section>
        </main>
    );
}
