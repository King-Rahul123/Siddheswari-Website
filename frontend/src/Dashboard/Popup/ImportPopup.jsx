import PopupModal from "./PopupModal";

export default function ImportPopup({ open, file, onFileChange, onImport, onClose }) {
    if (!open) return null;

    return (
        <PopupModal title="Import Products" onClose={onClose} sizeClassName="max-w-sm" titleClassName="text-lg">
            <label htmlFor="products-import-file" className="mb-3 block text-sm font-medium text-slate-600">Upload CSV / Excel File</label>
            <input id="products-import-file" type="file" accept=".csv,.xls,.xlsx" onChange={onFileChange} className="mb-4 w-full rounded-lg border p-2" />
            <div className="flex gap-3">
                <button type="button" onClick={onImport} disabled={!file} className="flex-1 rounded-lg bg-blue-600 py-2 text-white hover:bg-blue-700 disabled:opacity-50">
                    <i className="fas fa-cloud-upload-alt mr-2"></i>Import
                </button>
                <button type="button" onClick={onClose} className="flex-1 rounded-lg bg-gray-200 py-2 hover:bg-gray-300">Cancel</button>
            </div>
            <p className="mt-3 text-xs text-slate-400">Format: Product, Company, Batch, Expiry, Stock, MRP, PTR, PTS</p>
        </PopupModal>
    );
}
