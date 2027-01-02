import { useState } from "react";
import PopupModal from "./PopupModal";
import { Input, Textarea } from "./PopupFields";
import { MAX_DIRECTORY_LOGO_SIZE } from "../../data/companyDirectory";

function readLogoAsDataUrl(file) {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => {
            if (typeof reader.result !== "string") {
                reject(new Error("The selected logo could not be read. Choose another image."));
                return;
            }
            resolve(reader.result);
        };
        reader.onerror = () => reject(new Error("The selected logo could not be read. Choose another image."));
        reader.readAsDataURL(file);
    });
}

export default function AddFirmPopup({ onClose, onSave, firm }) {
    const [error, setError] = useState("");
    const [logoFile, setLogoFile] = useState(null);
    const [isSaving, setIsSaving] = useState(false);
    const isEditing = Boolean(firm);

    const handleSubmit = async (event) => {
        event.preventDefault();
        const formData = new FormData(event.currentTarget);
        let logo = firm?.logo || "";

        if (logoFile) {
            if (!logoFile.type.startsWith("image/")) {
                setError("The firm logo must be an image file.");
                return;
            }
            if (logoFile.size > MAX_DIRECTORY_LOGO_SIZE) {
                setError("Choose a logo smaller than 200 KB so it can be saved in this browser preview.");
                return;
            }

            setIsSaving(true);
            try {
                logo = await readLogoAsDataUrl(logoFile);
            } catch (logoError) {
                setError(logoError.message);
                setIsSaving(false);
                return;
            }
            setIsSaving(false);
        }

        const result = onSave({
            name: formData.get("firmName"),
            contactPerson: formData.get("contactPerson"),
            phone: formData.get("phone"),
            email: formData.get("email"),
            drugLicence: formData.get("drugLicence"),
            tradeLicence: formData.get("tradeLicence"),
            foodLicence: formData.get("foodLicence"),
            pan: formData.get("pan"),
            gst: formData.get("gst"),
            address: formData.get("address"),
            city: formData.get("city"),
            state: formData.get("state"),
            pinCode: formData.get("pinCode"),
            logo,
        });

        if (result) {
            setError(result);
            return;
        }

        onClose();
    };

    return (
        <PopupModal
            title={isEditing ? "Edit firm details" : "Add a firm"}
            onClose={onClose}
            sizeClassName="max-w-4xl"
            lockBodyScroll
        >
            <form onSubmit={handleSubmit} className="space-y-5 px-5 pb-5 sm:px-7 sm:pb-7">
                <div className="rounded-2xl bg-gradient-to-r from-teal-50 to-emerald-50 p-4 sm:p-5">
                    <p className="font-semibold text-teal-950">Firm profile</p>
                    <p className="mt-1 text-sm leading-6 text-teal-900/75">
                        Add the firm’s contact, address, and licence details. The directory is saved in this browser.
                    </p>
                </div>

                {error && (
                    <p role="alert" className="rounded-xl border border-rose-200 bg-rose-50 p-3 text-sm font-medium text-rose-800">
                        {error}
                    </p>
                )}

                <section className="rounded-2xl border border-slate-200 p-4 sm:p-5">
                    <div className="mb-4 flex items-center gap-3">
                        <span className="grid h-10 w-10 place-items-center rounded-xl bg-teal-50 text-teal-700">
                            <i className="fas fa-building" aria-hidden="true"></i>
                        </span>
                        <div>
                            <h3 className="font-bold text-slate-900">Firm and contact details</h3>
                            <p className="text-sm text-slate-500">Who operates this firm?</p>
                        </div>
                    </div>
                    <div className="grid gap-4 sm:grid-cols-2">
                        <Input
                            label="Firm name"
                            name="firmName"
                            defaultValue={firm?.name || ""}
                            placeholder="e.g. New Siddheswari Distributors"
                            autoComplete="organization"
                            required
                        />
                        <Input
                            label="Contact person"
                            name="contactPerson"
                            defaultValue={firm?.contactPerson || ""}
                            placeholder="Owner or primary contact"
                            autoComplete="name"
                            required
                        />
                        <Input
                            label="Mobile number"
                            name="phone"
                            defaultValue={firm?.phone || ""}
                            type="tel"
                            inputMode="tel"
                            placeholder="Enter mobile number"
                            autoComplete="tel"
                            required
                        />
                        <Input
                            label="Email address"
                            name="email"
                            defaultValue={firm?.email || ""}
                            type="email"
                            placeholder="name@example.com"
                            autoComplete="email"
                        />
                        <div className="sm:col-span-2">
                            {firm?.logo && !logoFile && (
                                <div className="mb-3 flex items-center gap-3 rounded-xl bg-slate-50 p-3">
                                    <img src={firm.logo} alt={`${firm.name} current logo`} className="h-12 w-12 rounded-lg border border-slate-200 bg-white object-contain p-1" />
                                    <span className="text-sm text-slate-600">Current logo. Choose a new image to replace it.</span>
                                </div>
                            )}
                            <label htmlFor="firm-logo" className="mb-1.5 block text-sm font-semibold text-slate-700">
                                {isEditing ? "Replace firm logo (optional)" : "Firm logo (optional)"}
                            </label>
                            <input
                                id="firm-logo"
                                type="file"
                                accept="image/*"
                                onChange={(event) => {
                                    setLogoFile(event.target.files?.[0] || null);
                                    setError("");
                                }}
                                className="w-full rounded-xl border border-slate-300 bg-white p-2 text-sm text-slate-600 file:mr-3 file:rounded-lg file:border-0 file:bg-teal-50 file:px-3 file:py-2 file:font-semibold file:text-teal-800 hover:file:bg-teal-100"
                            />
                            <p className="mt-1.5 text-xs text-slate-500">
                                Choose an image up to 200 KB. It will appear on the firm card.
                            </p>
                        </div>
                    </div>
                </section>

                <section className="rounded-2xl border border-slate-200 p-4 sm:p-5">
                    <div className="mb-4 flex items-center gap-3">
                        <span className="grid h-10 w-10 place-items-center rounded-xl bg-indigo-50 text-indigo-700">
                            <i className="fas fa-id-card" aria-hidden="true"></i>
                        </span>
                        <div>
                            <h3 className="font-bold text-slate-900">Licence and tax details</h3>
                            <p className="text-sm text-slate-500">Enter the firm’s registration numbers.</p>
                        </div>
                    </div>
                    <div className="grid gap-4 sm:grid-cols-2">
                        <Input
                            label="Drug licence (DL) number"
                            name="drugLicence"
                            defaultValue={firm?.drugLicence || ""}
                            placeholder="Enter drug licence number"
                        />
                        <Input
                            label="Trade licence number"
                            name="tradeLicence"
                            defaultValue={firm?.tradeLicence || ""}
                            placeholder="Enter trade licence number"
                        />
                        <Input
                            label="Food licence number"
                            name="foodLicence"
                            defaultValue={firm?.foodLicence || ""}
                            placeholder="Enter food licence number"
                        />
                        <Input
                            label="PAN number"
                            name="pan"
                            defaultValue={firm?.pan || ""}
                            placeholder="e.g. ABCDE1234F"
                            pattern="[A-Za-z]{5}[0-9]{4}[A-Za-z]"
                            maxLength={10}
                        />
                        <Input
                            label="GSTIN (optional)"
                            name="gst"
                            defaultValue={firm?.gst || ""}
                            placeholder="Enter GSTIN"
                            maxLength={15}
                        />
                    </div>
                </section>

                <section className="rounded-2xl border border-slate-200 p-4 sm:p-5">
                    <div className="mb-4 flex items-center gap-3">
                        <span className="grid h-10 w-10 place-items-center rounded-xl bg-amber-50 text-amber-700">
                            <i className="fas fa-map-marker-alt" aria-hidden="true"></i>
                        </span>
                        <div>
                            <h3 className="font-bold text-slate-900">Business address</h3>
                            <p className="text-sm text-slate-500">Where the firm is located.</p>
                        </div>
                    </div>
                    <div className="grid gap-4 sm:grid-cols-3">
                        <Input label="City" name="city" defaultValue={firm?.city || ""} placeholder="City" required />
                        <Input label="State" name="state" defaultValue={firm?.state || ""} placeholder="State" required />
                        <Input
                            label="PIN code"
                            name="pinCode"
                            defaultValue={firm?.pinCode || ""}
                            inputMode="numeric"
                            pattern="[0-9]{6}"
                            maxLength={6}
                            placeholder="6-digit PIN"
                            required
                        />
                        <div className="sm:col-span-3">
                            <Textarea
                                label="Full address"
                                name="address"
                                defaultValue={firm?.address || ""}
                                required
                            />
                        </div>
                    </div>
                </section>

                <div className="sticky bottom-0 -mx-5 flex flex-col-reverse gap-3 border-t border-slate-200 bg-white/95 px-5 py-4 backdrop-blur sm:-mx-7 sm:flex-row sm:justify-end sm:px-7">
                    <button
                        type="button"
                        onClick={onClose}
                        className="min-h-11 rounded-xl border border-slate-300 px-5 py-2.5 font-semibold text-slate-700 transition hover:bg-slate-50 focus:outline-none focus:ring-4 focus:ring-slate-100"
                    >
                        Cancel
                    </button>
                    <button
                        type="submit"
                        disabled={isSaving}
                        className="min-h-11 rounded-xl bg-teal-700 px-6 py-2.5 font-semibold text-white shadow-sm transition hover:bg-teal-800 focus:outline-none focus:ring-4 focus:ring-teal-200"
                    >
                        <i className={`fas ${isSaving ? "fa-spinner fa-spin" : isEditing ? "fa-save" : "fa-plus"} mr-2`} aria-hidden="true"></i>
                        {isSaving ? "Saving logo..." : isEditing ? "Save changes" : "Add firm"}
                    </button>
                </div>
            </form>
        </PopupModal>
    );
}
