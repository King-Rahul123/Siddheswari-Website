import { useEffect, useMemo, useRef, useState } from "react";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";
import AddPurchaseBillPopup from "../Popup/AddPurchaseBillPopup";
import { readPurchaseBills, savePurchaseBills } from "../../data/purchaseBills";

const formatCurrency = (value) =>
    `₹${Number(value || 0).toLocaleString("en-IN", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
    })}`;

const billTotal = (items) =>
    items.reduce((sum, item) => sum + Number(item.qty) * Number(item.rate), 0);

function handleDownloadBill(bill) {
    const doc = new jsPDF();
    doc.setFontSize(18);
    doc.text("Purchase Bill", 14, 18);
    doc.setFontSize(10);
    doc.text(`Company: ${bill.company}`, 14, 29);
    doc.text(`Bill No: ${bill.billNo}`, 14, 36);
    doc.text(`Date: ${bill.date || "—"}`, 14, 43);

    autoTable(doc, {
        head: [["Product", "Quantity", "Rate", "Amount"]],
        body: bill.items.map((item) => [
            item.product,
            item.qty,
            formatCurrency(item.rate),
            formatCurrency(item.qty * item.rate),
        ]),
        startY: 50,
        headStyles: { fillColor: [15, 118, 110] },
        styles: { cellPadding: 3 },
    });

    doc.setFontSize(12);
    doc.text(
        `Total amount: ${formatCurrency(billTotal(bill.items))}`,
        14,
        doc.lastAutoTable.finalY + 10
    );
    doc.save(`Purchase_Bill_${bill.billNo}.pdf`);
}

function ProductTable({ items }) {
    return (
        <div className="overflow-x-auto rounded-xl border border-slate-200">
            <table className="w-full border-collapse text-left">
                <thead className="bg-slate-50 text-xs font-semibold uppercase tracking-wide text-slate-500">
                    <tr>
                        <th scope="col" className="px-4 py-3">Product</th>
                        <th scope="col" className="px-4 py-3 text-right">Quantity</th>
                        <th scope="col" className="px-4 py-3 text-right">Rate</th>
                        <th scope="col" className="px-4 py-3 text-right">Amount</th>
                    </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                    {items.map((item, index) => (
                        <tr key={`${item.product}-${index}`} className="hover:bg-teal-50/40">
                            <td className="px-4 py-3 font-medium text-slate-800">{item.product}</td>
                            <td className="px-4 py-3 text-right text-slate-700">{item.qty}</td>
                            <td className="px-4 py-3 text-right text-slate-700">{formatCurrency(item.rate)}</td>
                            <td className="px-4 py-3 text-right font-semibold text-slate-900">
                                {formatCurrency(item.qty * item.rate)}
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

function EmptyState({ title, description, icon = "fas fa-receipt" }) {
    return (
        <div className="rounded-2xl border border-dashed border-slate-300 px-5 py-12 text-center">
            <div className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-teal-50 text-xl text-teal-700">
                <i className={icon} aria-hidden="true"></i>
            </div>
            <h3 className="mt-4 font-semibold text-slate-900">{title}</h3>
            <p className="mx-auto mt-1 max-w-md text-sm text-slate-500">{description}</p>
        </div>
    );
}

export default function Purchase_Sale() {
    const [purchaseBills, setPurchaseBills] = useState(readPurchaseBills);
    const [search, setSearch] = useState("");
    const [companyFilter, setCompanyFilter] = useState("");
    const [dateFilter, setDateFilter] = useState("");
    const [expandedBill, setExpandedBill] = useState(null);
    const [selectedIndex, setSelectedIndex] = useState(0);
    const [showAddPopup, setShowAddPopup] = useState(false);
    const searchInputRef = useRef(null);

    useEffect(() => {
        searchInputRef.current?.focus();
    }, []);

    const companies = useMemo(
        () => [...new Set(purchaseBills.map((bill) => bill.company))].sort((a, b) => a.localeCompare(b)),
        [purchaseBills]
    );
    const filteredBills = useMemo(() => {
        const query = search.trim().toLocaleLowerCase();
        return purchaseBills.filter((bill) => {
            const matchesCompany = !companyFilter || bill.company === companyFilter;
            const matchesDate = !dateFilter || bill.date === dateFilter;
            const billDetails = Object.entries(bill)
                .filter(([key]) => key !== "items")
                .map(([, value]) => value);
            const searchableText = [
                ...billDetails,
                ...bill.items.flatMap((item) => Object.values(item)),
                billTotal(bill.items),
            ].join(" ").toLocaleLowerCase();
            return matchesCompany && matchesDate && (!query || searchableText.includes(query));
        });
    }, [companyFilter, dateFilter, purchaseBills, search]);
    const allPurchaseTotal = purchaseBills.reduce(
        (sum, bill) => sum + billTotal(bill.items),
        0
    );

    const handleAddPurchaseBill = (bill) => {
        if (purchaseBills.some((existingBill) =>
            existingBill.billNo.toLocaleLowerCase() === bill.billNo.toLocaleLowerCase()
        )) {
            return "A bill with this number already exists. Enter a unique bill number.";
        }

        const nextBills = [bill, ...purchaseBills];
        try {
            savePurchaseBills(nextBills);
        } catch (error) {
            return `Could not save this bill. ${error instanceof Error ? error.message : "Please try again."}`;
        }

        setPurchaseBills(nextBills);
        setSearch("");
        setCompanyFilter("");
        setDateFilter("");
        setExpandedBill(null);
        setSelectedIndex(0);
        return "";
    };

    const openPurchaseBill = (bill, index) => {
        setSelectedIndex(index);
        setExpandedBill(bill);
    };

    const moveSelection = (direction) => {
        setSelectedIndex((currentIndex) =>
            Math.min(
                Math.max(currentIndex + direction, 0),
                Math.max(filteredBills.length - 1, 0)
            )
        );
        searchInputRef.current?.focus();
    };

    const handleSearchKeyDown = (event) => {
        if (expandedBill) {
            if (event.key === "Escape") {
                event.preventDefault();
                setExpandedBill(null);
            }
            return;
        }

        if (event.key === "ArrowDown") {
            event.preventDefault();
            moveSelection(1);
        } else if (event.key === "ArrowUp") {
            event.preventDefault();
            moveSelection(-1);
        } else if (event.key === "Enter" && filteredBills[selectedIndex]) {
            event.preventDefault();
            openPurchaseBill(filteredBills[selectedIndex], selectedIndex);
        }
    };

    return (
        <main className="mx-auto mt-6 mb-24 min-h-screen max-w-7xl md:mt-10 md:px-4 md:mb-0">
            <header className="mb-6 flex flex-col gap-5 rounded-2xl bg-gradient-to-r from-teal-900 via-teal-800 to-emerald-700 p-5 text-white shadow-lg sm:flex-row sm:items-center sm:justify-between md:p-7">
                <div>
                    <p className="text-xs font-bold uppercase tracking-[0.18em] text-teal-100">Transactions</p>
                    <h1 className="mt-2 flex items-center gap-3 text-2xl font-bold md:text-3xl">
                        <i className="fas fa-file-invoice-dollar" aria-hidden="true"></i>
                        Purchase bills
                    </h1>
                    <p className="mt-2 max-w-2xl text-sm leading-6 text-teal-50">
                        Search and review supplier purchases, or add a new bill.
                    </p>
                </div>
                <button
                    type="button"
                    onClick={() => setShowAddPopup(true)}
                    className="inline-flex min-h-12 shrink-0 items-center justify-center gap-2 rounded-xl bg-white px-5 py-3 font-bold text-teal-900 shadow-sm transition hover:bg-teal-50 focus:outline-none focus:ring-4 focus:ring-white/30"
                >
                    <i className="fas fa-plus" aria-hidden="true"></i>
                    Add purchase bill
                </button>
            </header>

            <>
                <section aria-label="Purchase summary" className="mb-6 grid gap-4 sm:grid-cols-3">
                        <SummaryCard icon="fas fa-file-invoice" label="Purchase bills" value={purchaseBills.length} />
                        <SummaryCard icon="fas fa-truck" label="Suppliers" value={companies.length} iconColor="text-indigo-700" iconBg="bg-indigo-50" />
                        <SummaryCard icon="fas fa-wallet" label="Recorded purchase total" value={formatCurrency(allPurchaseTotal)} iconColor="text-amber-700" iconBg="bg-amber-50" />
                    </section>

                    <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
                        <div className="border-b border-slate-100 p-5 md:p-6">
                            <h2 className="text-lg font-bold text-slate-900">Purchase bills</h2>
                            <p className="mt-1 text-sm text-slate-500">All bills are shown by default. Search by bill, supplier, or product, or narrow the list by date and supplier. Click a row, or use the arrow keys and Enter to open it.</p>
                            <div className="mt-4 grid gap-3 md:grid-cols-[minmax(0,1.5fr)_minmax(160px,1fr)_minmax(160px,1fr)]">
                                <div>
                                    <label htmlFor="purchase-bill-search" className="mb-1.5 block text-sm font-semibold text-slate-700">
                                        Search bills
                                    </label>
                                    <div className="relative">
                                        <i className="fas fa-search absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" aria-hidden="true"></i>
                                        <input
                                            id="purchase-bill-search"
                                            type="search"
                                            ref={searchInputRef}
                                            value={search}
                                            onKeyDown={handleSearchKeyDown}
                                            onChange={(event) => {
                                                setSearch(event.target.value);
                                                setSelectedIndex(0);
                                                setExpandedBill(null);
                                            }}
                                            placeholder="Bill number, company, or product"
                                            className="min-h-11 w-full rounded-xl border border-slate-300 bg-slate-50 py-2 pl-10 pr-3 text-sm text-slate-900 outline-none placeholder:text-slate-400 focus:border-teal-600 focus:bg-white focus:ring-4 focus:ring-teal-100"
                                        />
                                    </div>
                                </div>
                                <div>
                                    <label htmlFor="purchase-date-filter" className="mb-1.5 block text-sm font-semibold text-slate-700">Date</label>
                                    <input
                                        id="purchase-date-filter"
                                        type="date"
                                        value={dateFilter}
                                        onChange={(event) => {
                                            setDateFilter(event.target.value);
                                            setSelectedIndex(0);
                                            setExpandedBill(null);
                                        }}
                                        className="min-h-11 w-full rounded-xl border border-slate-300 bg-white px-3 text-sm text-slate-800 outline-none focus:border-teal-600 focus:ring-4 focus:ring-teal-100"
                                    />
                                </div>
                                <div>
                                    <label htmlFor="purchase-company-filter" className="mb-1.5 block text-sm font-semibold text-slate-700">Company / supplier</label>
                                    <select
                                        id="purchase-company-filter"
                                        value={companyFilter}
                                        onChange={(event) => {
                                            setCompanyFilter(event.target.value);
                                            setSelectedIndex(0);
                                            setExpandedBill(null);
                                        }}
                                        className="min-h-11 w-full rounded-xl border border-slate-300 bg-white px-3 text-sm text-slate-800 outline-none focus:border-teal-600 focus:ring-4 focus:ring-teal-100"
                                    >
                                        <option value="">All companies</option>
                                        {companies.map((supplier) => (
                                            <option key={supplier} value={supplier}>{supplier}</option>
                                        ))}
                                    </select>
                                </div>
                            </div>
                        </div>

                        <div className="p-4 md:p-6">
                            {expandedBill ? (
                                <div>
                                    <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                                        <div>
                                            <p className="text-xs font-bold uppercase tracking-wider text-teal-700">Purchase bill</p>
                                            <h3 className="mt-1 text-xl font-bold text-slate-900">{expandedBill.company}</h3>
                                            <p className="mt-1 text-sm text-slate-500">
                                                Bill <span className="font-semibold text-slate-800">{expandedBill.billNo}</span>
                                                <span className="mx-2 text-slate-300">•</span>
                                                {expandedBill.date}
                                            </p>
                                        </div>
                                        <div className="flex flex-wrap gap-2">
                                            <button
                                                type="button"
                                                onClick={() => handleDownloadBill(expandedBill)}
                                                className="inline-flex min-h-10 items-center gap-2 rounded-xl bg-teal-700 px-4 py-2 text-sm font-semibold text-white hover:bg-teal-800 focus:outline-none focus:ring-4 focus:ring-teal-100"
                                            >
                                                <i className="fas fa-download" aria-hidden="true"></i>
                                                Download bill
                                            </button>
                                            <button
                                                type="button"
                                                onClick={() => {
                                                    setExpandedBill(null);
                                                    searchInputRef.current?.focus();
                                                }}
                                                className="inline-flex min-h-10 items-center gap-2 rounded-xl border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50"
                                            >
                                                <i className="fas fa-arrow-left" aria-hidden="true"></i>
                                                Back to bills
                                            </button>
                                        </div>
                                    </div>
                                    <ProductTable items={expandedBill.items} />
                                    <div className="mt-4 flex justify-end">
                                        <div className="min-w-60 rounded-xl bg-teal-50 px-5 py-4 text-right">
                                            <p className="text-sm font-medium text-teal-800">Bill total</p>
                                            <p className="mt-1 text-2xl font-bold text-teal-950">
                                                {formatCurrency(billTotal(expandedBill.items))}
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            ) : filteredBills.length ? (
                                <>
                                    <p className="mb-3 text-sm text-slate-500" aria-live="polite">
                                        Showing <span className="font-semibold text-slate-800">{filteredBills.length}</span> of {purchaseBills.length} bills
                                    </p>
                                    <div className="overflow-x-auto rounded-xl border border-slate-200">
                                        <table className="w-full border-collapse text-left">
                                            <thead className="bg-slate-50 text-xs font-semibold uppercase tracking-wide text-slate-500">
                                                <tr>
                                                    <th scope="col" className="px-4 py-3">Bill number</th>
                                                    <th scope="col" className="px-4 py-3">Company / supplier</th>
                                                    <th scope="col" className="px-4 py-3">Date</th>
                                                    <th scope="col" className="px-4 py-3 text-right">Items</th>
                                                    <th scope="col" className="px-4 py-3 text-right">Total</th>
                                                </tr>
                                            </thead>
                                            <tbody className="divide-y divide-slate-100">
                                                {filteredBills.map((bill, index) => (
                                                    <tr
                                                        key={bill.billNo}
                                                        onClick={() => openPurchaseBill(bill, index)}
                                                        onKeyDown={(event) => {
                                                            if (event.key === "Enter" || event.key === " ") {
                                                                event.preventDefault();
                                                                openPurchaseBill(bill, index);
                                                            }
                                                        }}
                                                        role="button"
                                                        tabIndex={0}
                                                        aria-current={index === selectedIndex ? "true" : undefined}
                                                        className={`cursor-pointer transition focus:outline-none focus:ring-2 focus:ring-inset focus:ring-teal-600 ${index === selectedIndex ? "bg-teal-50" : "hover:bg-teal-50/40"}`}
                                                    >
                                                        <td className="whitespace-nowrap px-4 py-4 font-semibold text-teal-800">{bill.billNo}</td>
                                                        <td className="px-4 py-4 font-medium text-slate-800">{bill.company}</td>
                                                        <td className="whitespace-nowrap px-4 py-4 text-sm text-slate-600">{bill.date}</td>
                                                        <td className="px-4 py-4 text-right text-sm text-slate-600">{bill.items.length}</td>
                                                        <td className="whitespace-nowrap px-4 py-4 text-right font-semibold text-slate-900">{formatCurrency(billTotal(bill.items))}</td>
                                                    </tr>
                                                ))}
                                            </tbody>
                                        </table>
                                    </div>
                                </>
                            ) : (
                                <EmptyState
                                    title={purchaseBills.length ? "No matching purchase bills" : "No purchase bills yet"}
                                    description={purchaseBills.length
                                        ? "Try changing the search text or clearing one of the filters."
                                        : "Add a purchase bill to start keeping your supplier purchases organized."}
                                    icon="fas fa-file-circle-question"
                                />
                            )}
                        </div>
                    </section>
                    {showAddPopup && (
                        <AddPurchaseBillPopup
                            onClose={() => setShowAddPopup(false)}
                            onAdd={handleAddPurchaseBill}
                        />
                    )}
            </>
        </main>
    );
}

function SummaryCard({ icon, label, value, iconColor = "text-teal-700", iconBg = "bg-teal-50" }) {
    return (
        <div className="flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <span className={`grid h-12 w-12 shrink-0 place-items-center rounded-xl text-xl ${iconBg} ${iconColor}`}>
                <i className={icon} aria-hidden="true"></i>
            </span>
            <div className="min-w-0">
                <p className="text-sm font-medium text-slate-500">{label}</p>
                <p className="truncate text-xl font-bold text-slate-900">{value}</p>
            </div>
        </div>
    );
}
