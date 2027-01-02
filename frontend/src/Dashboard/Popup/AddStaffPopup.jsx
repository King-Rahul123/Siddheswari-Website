import PopupModal from "./PopupModal";
import { Input, Select, Textarea } from "./PopupFields";

export default function AddStaffPopup({ onClose, onAdd }) {
    const handleSubmit = (event) => {
        event.preventDefault();
        const formData = new FormData(event.currentTarget);
        onAdd?.({
            name: formData.get("name"),
            phone: formData.get("phone"),
            role: formData.get("role"),
            gender: formData.get("gender"),
            salary: Number(formData.get("salary") || 0),
            address: formData.get("address"),
        });
        alert("Staff member added successfully");
        onClose();
    };

    return (
        <PopupModal
            title="Add staff member"
            onClose={onClose}
            sizeClassName="max-w-3xl"
            lockBodyScroll
        >
            <form onSubmit={handleSubmit} className="space-y-5 px-5 pb-5 sm:px-7 sm:pb-7">
                <div className="rounded-2xl bg-gradient-to-r from-teal-50 to-emerald-50 p-4">
                    <p className="font-semibold text-teal-950">Staff profile</p>
                    <p className="mt-1 text-sm leading-6 text-teal-900/75">
                        Add the contact and role details you need to manage your team.
                        Name, mobile number, and role are required.
                    </p>
                </div>

                <section className="rounded-2xl border border-slate-200 p-4 sm:p-5">
                    <div className="mb-4 flex items-center gap-3">
                        <span className="grid h-10 w-10 place-items-center rounded-xl bg-teal-50 text-teal-700">
                            <i className="fas fa-user" aria-hidden="true"></i>
                        </span>
                        <div>
                            <h3 className="font-bold text-slate-900">Personal details</h3>
                            <p className="text-sm text-slate-500">Basic information for this team member.</p>
                        </div>
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2">
                        <Input
                            label="Full name"
                            name="name"
                            placeholder="Enter full name"
                            autoComplete="name"
                            required
                        />
                        <Input
                            label="Mobile number"
                            name="phone"
                            type="tel"
                            inputMode="tel"
                            placeholder="Enter mobile number"
                            autoComplete="tel"
                            required
                        />
                        <Select
                            label="Role"
                            name="role"
                            required
                            options={["Admin", "Accounts", "Billing", "Salesperson", "Driver", "Staff"]}
                        />
                        <Select
                            label="Gender (optional)"
                            name="gender"
                            options={["Female", "Male", "Other", "Prefer not to say"]}
                        />
                        <Input
                            label="Monthly salary (₹, optional)"
                            name="salary"
                            type="number"
                            min="0"
                            step="0.01"
                            inputMode="decimal"
                            placeholder="Enter amount"
                        />
                        <div className="sm:col-span-2">
                            <Textarea
                                label="Address (optional)"
                                name="address"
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
                        className="min-h-11 rounded-xl bg-teal-700 px-6 py-2.5 font-semibold text-white shadow-sm transition hover:bg-teal-800 focus:outline-none focus:ring-4 focus:ring-teal-200"
                    >
                        <i className="fas fa-user-plus mr-2" aria-hidden="true"></i>
                        Add staff member
                    </button>
                </div>
            </form>
        </PopupModal>
    );
}
