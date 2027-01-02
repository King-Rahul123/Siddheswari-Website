import { useMemo, useState } from "react";
import AddSaleBillPopup from "../Popup/AddSaleBillPopup";
import { readSalesBills, saveSalesBills } from "../../data/salesBills";

const formatCurrency = (value) =>
    `₹${Number(value || 0).toLocaleString("en-IN", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
    })}`;

const billTotal = (items) =>
    items.reduce((sum, item) => sum + Number(item.qty) * Number(item.rate), 0);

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

export default function Sales() {
    const [salesBills, setSalesBills] = useState(readSalesBills);
    const [search, setSearch] = useState("");
    const [dateFilter, setDateFilter] = useState("");
    const [showAddPopup, setShowAddPopup] = useState(false);

    const customers = useMemo(
        () => [...new Set(salesBills.map((bill) => bill.customer))].sort((a, b) => a.localeCompare(b)),
        [salesBills]
    );
    const filteredBills = useMemo(() => {
        const query = search.trim().toLocaleLowerCase();
        return salesBills.filter((bill) => {
            const matchesDate = !dateFilter || bill.date === dateFilter;
            const searchableText = `${bill.billNo} ${bill.customer}`.toLocaleLowerCase();
            return matchesDate && (!query || searchableText.includes(query));
        });
    }, [dateFilter, salesBills, search]);
    const totalSales = salesBills.reduce((sum, bill) => sum + billTotal(bill.items), 0);

    const handleAddSale = (bill) => {
        if (salesBills.some((existingBill) =>
            existingBill.billNo.toLocaleLowerCase() === bill.billNo.toLocaleLowerCase()
        )) {
            return "A bill with this number already exists. Enter a unique bill number.";
        }

        const nextBills = [bill, ...salesBills];
        try {
            saveSalesBills(nextBills);
        } catch (error) {
            return `Could not save this bill. ${error instanceof Error ? error.message : "Please try again."}`;
        }

        setSalesBills(nextBills);
        setSearch("");
        setDateFilter("");
        return "";
    };

    return (
        <main className="mx-auto mt-6 mb-24 min-h-screen max-w-7xl md:mt-10 md:px-4 md:mb-0">
            <header className="mb-6 flex flex-col gap-5 rounded-2xl bg-gradient-to-r from-teal-900 via-teal-800 to-emerald-700 p-5 text-white shadow-lg sm:flex-row sm:items-center sm:justify-between md:p-4">
                <div>
                    <p className="text-xs font-bold uppercase tracking-[0.18em] text-teal-100">Transactions</p>
                    <h1 className="mt-1 flex items-center gap-2 text-2xl font-bold md:text-3xl">
                        <i className="fas fa-file-invoice" aria-hidden="true"></i>
                        Sales
                    </h1>
                    <p className="mmax-w-2xl text-xs leading-6 text-teal-50">
                        Review customer bills, search sales, or record a new sale.
                    </p>
                </div>
                <button
                    type="button"
                    onClick={() => setShowAddPopup(true)}
                    className="inline-flex min-h-12 shrink-0 items-center justify-center gap-2 rounded-xl bg-white px-5 py-3 font-bold text-teal-900 shadow-sm transition hover:bg-teal-50 focus:outline-none focus:ring-4 focus:ring-white/30"
                >
                    <i className="fas fa-plus" aria-hidden="true"></i>
                    Add sale
                </button>
            </header>

            <section aria-label="Sales summary" className="mb-6 grid gap-4 sm:grid-cols-3">
                <SummaryCard icon="fas fa-file-invoice" label="Sales bills" value={salesBills.length} />
                <SummaryCard icon="fas fa-users" label="Customers" value={customers.length} iconColor="text-indigo-700" iconBg="bg-indigo-50" />
                <SummaryCard icon="fas fa-wallet" label="Recorded sales total" value={formatCurrency(totalSales)} iconColor="text-amber-700" iconBg="bg-amber-50" />
            </section>

            <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
                <div className="border-b border-slate-100 p-5 md:p-6">
                    <h2 className="text-lg font-bold text-slate-900">All sales bills</h2>
                    <p className="mt-1 text-sm text-slate-500">All bills are shown by default. Search by bill number or customer name, or filter by date.</p>
                    <div className="mt-4 grid gap-3 md:grid-cols-[minmax(0,1.5fr)_minmax(160px,1fr)]">
                        <div>
                            <label htmlFor="sales-search" className="mb-1.5 block text-sm font-semibold text-slate-700">Search bills</label>
                            <div className="relative">
                                <i className="fas fa-search absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" aria-hidden="true"></i>
                                <input
                                    id="sales-search"
                                    type="search"
                                    value={search}
                                    onChange={(event) => setSearch(event.target.value)}
                                    placeholder="Bill number or customer name"
                                    className="min-h-11 w-full rounded-xl border border-slate-300 bg-slate-50 py-2 pl-10 pr-3 text-sm text-slate-900 outline-none placeholder:text-slate-400 focus:border-teal-600 focus:bg-white focus:ring-4 focus:ring-teal-100"
                                />
                            </div>
                        </div>
                        <div>
                            <label htmlFor="sales-date-filter" className="mb-1.5 block text-sm font-semibold text-slate-700">Date</label>
                            <input
                                id="sales-date-filter"
                                type="date"
                                value={dateFilter}
                                onChange={(event) => setDateFilter(event.target.value)}
                                className="min-h-11 w-full rounded-xl border border-slate-300 bg-white px-3 text-sm text-slate-800 outline-none focus:border-teal-600 focus:ring-4 focus:ring-teal-100"
                            />
                        </div>
                    </div>
                </div>

                <div className="p-4 md:p-6">
                    <p className="mb-3 text-sm text-slate-500" aria-live="polite">
                        Showing <span className="font-semibold text-slate-800">{filteredBills.length}</span> of {salesBills.length} bills
                    </p>
                    <div className="h-[28rem] overflow-auto rounded-xl border border-slate-200">
                        {filteredBills.length ? (
                            <table className="w-full border-collapse text-left">
                                <thead className="sticky top-0 z-10 bg-slate-50 text-xs font-semibold uppercase tracking-wide text-slate-500">
                                    <tr>
                                        <th scope="col" className="px-4 py-3">Bill number</th>
                                        <th scope="col" className="px-4 py-3">Customer</th>
                                        <th scope="col" className="px-4 py-3">Date</th>
                                        <th scope="col" className="px-4 py-3 text-right">Items</th>
                                        <th scope="col" className="px-4 py-3 text-right">Total</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-slate-100">
                                    {filteredBills.map((bill) => (
                                        <tr key={bill.billNo} className="transition hover:bg-teal-50/40">
                                            <td className="whitespace-nowrap px-4 py-4 font-semibold text-teal-800">{bill.billNo}</td>
                                            <td className="px-4 py-4 font-medium text-slate-800">{bill.customer}</td>
                                            <td className="whitespace-nowrap px-4 py-4 text-sm text-slate-600">{bill.date}</td>
                                            <td className="px-4 py-4 text-right text-sm text-slate-600">{bill.items.length}</td>
                                            <td className="whitespace-nowrap px-4 py-4 text-right font-semibold text-slate-900">{formatCurrency(billTotal(bill.items))}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        ) : (
                            <div className="flex min-h-full flex-col items-center justify-center px-5 py-12 text-center">
                                <div className="grid h-14 w-14 place-items-center rounded-2xl bg-teal-50 text-xl text-teal-700">
                                    <i className="fas fa-file-circle-question" aria-hidden="true"></i>
                                </div>
                                <h3 className="mt-4 font-semibold text-slate-900">
                                    {salesBills.length ? "No matching sales bills" : "No sales bills yet"}
                                </h3>
                                <p className="mx-auto mt-1 max-w-md text-sm text-slate-500">
                                    {salesBills.length
                                        ? "Try changing the search text or clearing the date filter."
                                        : "Add a sale to start keeping your customer bills organized."}
                                </p>
                            </div>
                        )}
                    </div>
                </div>
            </section>

            {showAddPopup && (
                <AddSaleBillPopup
                    onClose={() => setShowAddPopup(false)}
                    onAdd={handleAddSale}
                />
            )}
        </main>
    );
}
