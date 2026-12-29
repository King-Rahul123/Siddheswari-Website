import PopupModal from "./PopupModal";
import { FileInput, Input, Select, Textarea } from "./PopupFields";

export default function AddShopPopup({ onClose }) {
    const handleSubmit = (event) => {
        event.preventDefault();
        alert("Shop registered successfully");
        onClose();
    };

    return (
        <PopupModal title="Register Shop" onClose={onClose} lockBodyScroll>
            <form onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-4 rounded-xl border bg-slate-50 p-4">
                    <h3 className="text-sm font-semibold uppercase tracking-wide text-slate-700">Basic Information</h3>
                    <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                        <Input label="Shop Name" required />
                        <Input label="Mobile Number" required />
                        <Input label="Proprietor Name" required />
                        <FileInput label="Proprietor Image" required />
                    </div>
                    <Input label="Email Address" type="email" />
                </div>

                <div className="space-y-4 rounded-xl border bg-slate-50 p-4">
                    <h3 className="text-sm font-semibold uppercase tracking-wide text-slate-700">Address Details</h3>
                    <div className="grid grid-cols-1 gap-5 md:grid-cols-4">
                        <Select label="State" required options={["West Bengal", "Odisha", "Bihar", "Jharkhand"]} />
                        <Select label="District" required options={["Kolkata", "Howrah", "Hooghly", "North 24 Parganas"]} />
                        <Select label="City" required options={["Kolkata", "Howrah", "Chandannagar"]} />
                        <Input label="PIN Code" required />
                    </div>
                    <Textarea label="Permanent Address" required />
                    <Textarea label="Shop Address" required />
                </div>

                <div className="space-y-4 rounded-xl border bg-slate-50 p-4">
                    <h3 className="text-sm font-semibold uppercase tracking-wide text-slate-700">Identity & Licences</h3>
                    <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                        <Input label="Aadhar Number" required />
                        <FileInput label="Aadhar Image / PDF" required />
                        <Input label="PAN Number" required />
                        <FileInput label="PAN Image / PDF" required />
                        <Input label="Drug Licence Number" required />
                        <FileInput label="Drug Licence Image / PDF" required />
                        <Input label="BCDA Number" required />
                        <FileInput label="BCDA Image / PDF" required />
                    </div>
                    <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                        <div>
                            <label className="mb-1 flex items-center gap-2">
                                <span className="text-sm font-medium text-slate-600">GST Number</span>
                                <i className="fas fa-info-circle cursor-pointer text-xs text-gray-400 hover:text-blue-600" title="GST is optional. If not provided, GST benefits will not be applied." />
                            </label>
                            <Input />
                        </div>
                        <FileInput label="GST Image / PDF (Optional)" />
                    </div>
                </div>

                <div className="-mt-2 flex flex-col justify-between pl-5 pr-5 md:flex-row md:items-center">
                    <label className="flex cursor-pointer items-center gap-2 text-xs text-slate-600 md:text-sm">
                        <input type="checkbox" required className="h-3 w-3 rounded border-gray-300 text-blue-600 focus:ring-blue-500" />
                        <span>I accept the <strong className="text-slate-700">Terms & Conditions</strong></span>
                    </label>
                    <p className="text-xs text-red-500 md:text-sm">* Fields marked with are mandatory</p>
                </div>

                <div className="flex justify-end gap-3 border-t pt-4">
                    <button type="button" onClick={onClose} className="rounded-lg border border-gray-300 px-5 py-2 hover:bg-gray-100">Cancel</button>
                    <button type="submit" className="rounded-lg bg-emerald-600 px-6 py-2 font-medium text-white hover:bg-emerald-700">Register Shop</button>
                </div>
            </form>
        </PopupModal>
    );
}
