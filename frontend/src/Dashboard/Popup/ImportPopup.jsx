import PopupModal from "./PopupModal";

export default function ImportPopup({ open, file, error, onFileChange, onImport, onClose }) {
    if (!open) return null;

    return (
        <PopupModal title="Import products" onClose={onClose} sizeClassName="max-w-lg" titleClassName="text-xl">
            <div className="space-y-4 px-5 pb-5 sm:px-7 sm:pb-7">
                <div className="rounded-xl bg-teal-50 p-4 text-sm leading-6 text-teal-950">
                    Choose a CSV file with these columns: Product, Company, Batch, Expiry, Stock, MRP, PTR, PTS.
                </div>
                <div className="rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm leading-6 text-amber-950">
                    Importing replaces the current inventory. Export a copy first if you need to keep it.
                </div>
                {error && (
                    <p role="alert" className="rounded-xl border border-rose-200 bg-rose-50 p-3 text-sm font-medium text-rose-800">
                        {error}
                    </p>
                )}
                <div>
                    <label htmlFor="products-import-file" className="mb-1.5 block text-sm font-semibold text-slate-700">
                        Product CSV file
                    </label>
                    <input
                        id="products-import-file"
                        type="file"
                        accept=".csv,text/csv"
                        onChange={onFileChange}
                        className="w-full rounded-xl border border-slate-300 bg-white p-2 text-sm text-slate-600 file:mr-3 file:rounded-lg file:border-0 file:bg-teal-50 file:px-3 file:py-2 file:font-semibold file:text-teal-800 hover:file:bg-teal-100"
                    />
                    {file && <p className="mt-2 truncate text-xs text-slate-500">Selected: {file.name}</p>}
                </div>
                <div className="flex flex-col-reverse gap-3 sm:flex-row">
                    <button
                        type="button"
                        onClick={onClose}
                        className="min-h-11 flex-1 rounded-xl border border-slate-300 py-2 font-semibold text-slate-700 hover:bg-slate-50"
                    >
                        Cancel
                    </button>
                    <button
                        type="button"
                        onClick={onImport}
                        disabled={!file}
                        className="min-h-11 flex-1 rounded-xl bg-teal-700 py-2 font-semibold text-white hover:bg-teal-800 disabled:cursor-not-allowed disabled:opacity-50"
                    >
                        <i className="fas fa-file-import mr-2" aria-hidden="true"></i>Import CSV
                    </button>
                </div>
            </div>
        </PopupModal>
    );
}
