import { useState } from "react";
import PopupModal from "./PopupModal";
import { FileInput, Input, Textarea } from "./PopupFields";

export default function AddStaffPopup({ onClose }) {
    const [gender, setGender] = useState("");
    const [role, setRole] = useState("");
    const [dashboardAccess, setDashboardAccess] = useState("none");

    const handleSubmit = (event) => {
        event.preventDefault();
        alert("Staff added successfully");
        onClose();
    };

    return (
        <PopupModal title="Add Staff" onClose={onClose} lockBodyScroll>
            <form onSubmit={handleSubmit} className="space-y-6">
                <div className="space-y-2 rounded-xl border bg-slate-50 p-4">
                    <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                        <Input label="Name" />
                        <Input label="Mobile Number" />
                        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                            <div>
                                <label htmlFor="staff-gender" className="mb-1 block text-sm font-medium text-slate-600">Gender</label>
                                <select id="staff-gender" value={gender} onChange={(event) => setGender(event.target.value)} className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500">
                                    <option value="">Select Gender</option>
                                    <option>Female</option>
                                    <option>Male</option>
                                    <option>Other</option>
                                </select>
                            </div>
                            <div>
                                <label htmlFor="staff-role" className="mb-1 block text-sm font-medium text-slate-600">Role</label>
                                <select id="staff-role" value={role} onChange={(event) => setRole(event.target.value)} className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500">
                                    <option value="">Select Role</option>
                                    <option>Admin</option>
                                    <option>Accounts</option>
                                    <option>Billing</option>
                                    <option>Sales Man</option>
                                    <option>Staff</option>
                                </select>
                            </div>
                        </div>
                        <Input label="Salary" type="number" />
                    </div>

                    <Textarea label="Permanent Address" />

                    <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                        <Input label={role === "Driver" ? "Driving License Number" : "Aadhar Number"} />
                        <FileInput label={role === "Driver" ? "Driving License Image / PDF" : "Aadhar Image / PDF"} />
                    </div>
                    
                    <div className="space-y-2 border-t border-slate-200 pt-4">
                        <h3 className="text-sm font-semibold uppercase tracking-wide text-slate-700">Login Credentials</h3>
                        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                            <Input label="User ID" required />
                            <Input label="Password" type="password" required />
                        </div>
                        <div>
                            <label htmlFor="dashboard-access" className="mb-1 block text-sm font-medium text-slate-600">Dashboard Access Level</label>
                            <select id="dashboard-access" value={dashboardAccess} onChange={(event) => setDashboardAccess(event.target.value)} className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500">
                                <option value="none">No dashboard access</option>
                                <option value="limited">Limited access</option>
                                <option value="admin">Full/Admin access</option>
                            </select>
                        </div>
                    </div>
                </div>
                <p className="-mt-3 mb-2 mr-5 text-right text-sm text-red-500">All fields are mandatory</p>
                <div className="flex justify-end gap-3 border-t pt-3">
                    <button type="button" onClick={onClose} className="rounded-lg border border-gray-300 px-5 py-2 hover:bg-gray-100">Cancel</button>
                    <button type="submit" className="rounded-lg bg-blue-600 px-6 py-2 font-medium text-white hover:bg-blue-700">Add Staff</button>
                </div>
            </form>
        </PopupModal>
    );
}
