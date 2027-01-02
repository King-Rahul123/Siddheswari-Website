import { useState } from "react";
import PopupModal from "./PopupModal";

const blankItem = () => ({ product: "", qty: "1", rate: "" });
const getTodayDate = () => {
    const today = new Date();
    const month = String(today.getMonth() + 1).padStart(2, "0");
    const day = String(today.getDate()).padStart(2, "0");
    return `${today.getFullYear()}-${month}-${day}`;
};

export default function AddPurchaseBillPopup({ onClose, onAdd }) {
    const [company, setCompany] = useState("");
    const [billNo, setBillNo] = useState("");
    const [date, setDate] = useState(getTodayDate);
    const [items, setItems] = useState([blankItem()]);
    const [error, setError] = useState("");

    const total = items.reduce(
        (sum, item) => sum + Number(item.qty || 0) * Number(item.rate || 0),
        0
    );

    const updateItem = (index, key, value) => {
        setItems((currentItems) =>
            currentItems.map((item, itemIndex) =>
                itemIndex === index ? { ...item, [key]: value } : item
            )
        );
    };

    const handleSubmit = (event) => {
        event.preventDefault();
        const validItems = items.map((item) => ({
            product: item.product.trim(),
            qty: Number(item.qty),
            rate: Number(item.rate),
        }));

        if (validItems.some((item) => (
            !item.product ||
            !Number.isFinite(item.qty) ||
            !Number.isInteger(item.qty) ||
            item.qty <= 0 ||
            !Number.isFinite(item.rate) ||
            item.rate < 0
        ))) {
            setError("Enter a product name, a quantity greater than zero, and a valid rate for every item.");
            return;
        }

        const result = onAdd({
            company: company.trim(),
            billNo: billNo.trim(),
            date,
            items: validItems,
        });
        if (result) {
            setError(result);
            return;
        }

        onClose();
    };

    return (
        <PopupModal
            title="Add purchase bill"
            onClose={onClose}
            sizeClassName="max-w-4xl"
            lockBodyScroll
        >
            <form onSubmit={handleSubmit} className="space-y-5 px-5 pb-5 sm:px-7 sm:pb-7">
                <div className="rounded-2xl bg-gradient-to-r from-teal-50 to-emerald-50 p-4">
                    <p className="font-semibold text-teal-950">Bill information</p>
                    <p className="mt-1 text-sm leading-6 text-teal-900/75">
                        Enter the supplier bill details and the products received.
                    </p>
                </div>

                {error && (
                    <p role="alert" className="rounded-xl border border-rose-200 bg-rose-50 p-3 text-sm font-medium text-rose-800">
                        {error}
                    </p>
                )}

                <section className="rounded-2xl border border-slate-200 p-4 sm:p-5">
                    <div className="grid gap-4 sm:grid-cols-3">
                        <div>
                            <label htmlFor="purchase-company" className="mb-1.5 block text-sm font-semibold text-slate-700">Company / supplier</label>
                            <input
                                id="purchase-company"
                                value={company}
                                onChange={(event) => setCompany(event.target.value)}
                                required
                                maxLength={100}
                                placeholder="Supplier name"
                                className="min-h-11 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm outline-none focus:border-teal-600 focus:ring-4 focus:ring-teal-100"
                            />
                        </div>
                        <div>
                            <label htmlFor="purchase-bill-number" className="mb-1.5 block text-sm font-semibold text-slate-700">Bill number</label>
                            <input
                                id="purchase-bill-number"
                                value={billNo}
                                onChange={(event) => setBillNo(event.target.value)}
                                required
                                maxLength={50}
                                placeholder="e.g. P-202"
                                className="min-h-11 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm outline-none focus:border-teal-600 focus:ring-4 focus:ring-teal-100"
                            />
                        </div>
                        <div>
                            <label htmlFor="purchase-bill-date" className="mb-1.5 block text-sm font-semibold text-slate-700">Bill date</label>
                            <input
                                id="purchase-bill-date"
                                type="date"
                                value={date}
                                onChange={(event) => setDate(event.target.value)}
                                required
                                className="min-h-11 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm outline-none focus:border-teal-600 focus:ring-4 focus:ring-teal-100"
                            />
                        </div>
                    </div>
                </section>

                <section className="rounded-2xl border border-slate-200 p-4 sm:p-5">
                    <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                        <div>
                            <h3 className="font-bold text-slate-900">Items on this bill</h3>
                            <p className="mt-1 text-sm text-slate-500">Enter each product, quantity, and purchase rate.</p>
                        </div>
                        <button
                            type="button"
                            onClick={() => setItems((currentItems) => [...currentItems, blankItem()])}
                            className="inline-flex min-h-10 items-center gap-2 rounded-xl border border-teal-200 px-4 py-2 text-sm font-semibold text-teal-800 hover:bg-teal-50"
                        >
                            <i className="fas fa-plus" aria-hidden="true"></i>
                            Add item
                        </button>
                    </div>

                    <div className="space-y-3">
                        {items.map((item, index) => (
                            <div key={index} className="grid items-end gap-3 rounded-xl bg-slate-50 p-3 sm:grid-cols-[minmax(0,1fr)_120px_150px_auto]">
                                <div>
                                    <label htmlFor={`purchase-item-${index}`} className="mb-1 block text-xs font-semibold text-slate-600">Product</label>
                                    <input
                                        id={`purchase-item-${index}`}
                                        value={item.product}
                                        onChange={(event) => updateItem(index, "product", event.target.value)}
                                        required
                                        placeholder="Product name"
                                        className="min-h-10 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm outline-none focus:border-teal-600 focus:ring-4 focus:ring-teal-100"
                                    />
                                </div>
                                <div>
                                    <label htmlFor={`purchase-qty-${index}`} className="mb-1 block text-xs font-semibold text-slate-600">Quantity</label>
                                    <input
                                        id={`purchase-qty-${index}`}
                                        type="number"
                                        min="1"
                                        step="1"
                                        value={item.qty}
                                        onChange={(event) => updateItem(index, "qty", event.target.value)}
                                        required
                                        className="min-h-10 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm outline-none focus:border-teal-600 focus:ring-4 focus:ring-teal-100"
                                    />
                                </div>
                                <div>
                                    <label htmlFor={`purchase-rate-${index}`} className="mb-1 block text-xs font-semibold text-slate-600">Rate (₹)</label>
                                    <input
                                        id={`purchase-rate-${index}`}
                                        type="number"
                                        min="0"
                                        step="0.01"
                                        inputMode="decimal"
                                        value={item.rate}
                                        onChange={(event) => updateItem(index, "rate", event.target.value)}
                                        required
                                        placeholder="0.00"
                                        className="min-h-10 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm outline-none focus:border-teal-600 focus:ring-4 focus:ring-teal-100"
                                    />
                                </div>
                                <button
                                    type="button"
                                    aria-label={`Remove product row ${index + 1}`}
                                    title="Remove item"
                                    disabled={items.length === 1}
                                    onClick={() => setItems((currentItems) => currentItems.filter((_, itemIndex) => itemIndex !== index))}
                                    className="grid h-10 w-10 place-items-center rounded-lg text-slate-500 hover:bg-rose-50 hover:text-rose-700 disabled:cursor-not-allowed disabled:opacity-30"
                                >
                                    <i className="fas fa-trash" aria-hidden="true"></i>
                                </button>
                            </div>
                        ))}
                    </div>

                    <div className="mt-4 flex justify-end">
                        <div className="rounded-xl bg-teal-50 px-4 py-3 text-right">
                            <p className="text-xs font-semibold uppercase tracking-wide text-teal-800">Bill total</p>
                            <p className="mt-1 text-xl font-bold text-teal-950">
                                ₹{total.toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                            </p>
                        </div>
                    </div>
                </section>

                <div className="sticky bottom-0 -mx-5 flex flex-col-reverse gap-3 border-t border-slate-200 bg-white/95 px-5 py-4 backdrop-blur sm:-mx-7 sm:flex-row sm:justify-end sm:px-7">
                    <button
                        type="button"
                        onClick={onClose}
                        className="min-h-11 rounded-xl border border-slate-300 px-5 py-2.5 font-semibold text-slate-700 hover:bg-slate-50"
                    >
                        Cancel
                    </button>
                    <button
                        type="submit"
                        className="min-h-11 rounded-xl bg-teal-700 px-6 py-2.5 font-semibold text-white shadow-sm hover:bg-teal-800"
                    >
                        <i className="fas fa-check mr-2" aria-hidden="true"></i>
                        Save purchase bill
                    </button>
                </div>
            </form>
        </PopupModal>
    );
}
