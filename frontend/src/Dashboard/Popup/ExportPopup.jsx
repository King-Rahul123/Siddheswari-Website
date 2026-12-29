import PopupModal from "./PopupModal";

export default function ExportPopup({ open, title, onClose, onExportPDF, onExportExcel, onExportCSV }) {
    if (!open) return null;

    return (
        <PopupModal title={title} onClose={onClose} sizeClassName="max-w-xs" titleClassName="text-lg">
            <div className="flex flex-col gap-3">
                <button type="button" onClick={onExportPDF} className="w-full rounded-lg bg-red-100 py-2 font-medium text-red-700 hover:bg-red-200"><i className="fas fa-file-pdf mr-2"></i>Export as PDF</button>
                <button type="button" onClick={onExportExcel} className="w-full rounded-lg bg-green-100 py-2 font-medium text-green-700 hover:bg-green-200"><i className="fas fa-file-excel mr-2"></i>Export as Excel</button>
                <button type="button" onClick={onExportCSV} className="w-full rounded-lg bg-blue-100 py-2 font-medium text-blue-700 hover:bg-blue-200"><i className="fas fa-file-csv mr-2"></i>Export as CSV</button>
            </div>
        </PopupModal>
    );
}
