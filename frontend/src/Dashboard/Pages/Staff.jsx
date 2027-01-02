import { useMemo, useState } from "react";
import AddStaffPopup from "../Popup/AddStaffPopup";
import { addStaffMember, readStaffDirectory } from "../../data/staffDirectory";

const formatSalary = (salary) =>
    salary ? `₹${Number(salary).toLocaleString("en-IN")}` : "Not set";

export default function Staff() {
    const [staff, setStaff] = useState(readStaffDirectory);
    const [search, setSearch] = useState("");
    const [roleFilter, setRoleFilter] = useState("all");
    const [showAddStaffPopup, setShowAddStaffPopup] = useState(false);

    const roles = useMemo(
        () => [...new Set(staff.map((member) => member.role).filter(Boolean))].sort(),
        [staff]
    );

    const filteredStaff = useMemo(() => {
        const query = search.trim().toLowerCase();
        return staff.filter((member) => {
            const matchesSearch = [
                member.name,
                member.phone,
                member.role,
                member.address,
            ].some((value) => String(value || "").toLowerCase().includes(query));
            const matchesRole = roleFilter === "all" || member.role === roleFilter;
            return matchesSearch && matchesRole;
        });
    }, [roleFilter, search, staff]);

    const handleAddStaff = (memberDetails) => {
        const newMember = addStaffMember(memberDetails);
        setStaff((currentStaff) => [...currentStaff, newMember]);
    };

    return (
        <main className="min-h-screen mt-6 mb-24 md:my-10 md:px-6 md:mb-0">
            <header className="mb-6 flex flex-col gap-4 rounded-2xl bg-gradient-to-r from-teal-800 to-emerald-700 px-5 py-6 text-white shadow-lg sm:flex-row sm:items-center sm:justify-between md:px-8">
                <div>
                    <p className="mb-1 text-xs font-semibold uppercase tracking-[0.18em] text-teal-100">
                        Team
                    </p>
                    <h1 className="text-2xl font-bold md:text-3xl">Staff management</h1>
                    <p className="mt-2 max-w-xl text-sm text-teal-50">
                        Keep your team details organized and easy to find.
                    </p>
                </div>
                <button
                    type="button"
                    onClick={() => setShowAddStaffPopup(true)}
                    className="inline-flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-xl bg-white px-5 py-3 font-semibold text-teal-800 shadow-sm transition hover:bg-teal-50 focus:outline-none focus:ring-4 focus:ring-white/40"
                >
                    <i className="fas fa-user-plus" aria-hidden="true"></i>
                    Add staff member
                </button>
            </header>

            <section aria-label="Staff summary" className="mb-6 grid gap-4 sm:grid-cols-2">
                <div className="flex items-center gap-4 rounded-2xl border border-teal-100 bg-white p-5 shadow-sm">
                    <div className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-teal-50 text-xl text-teal-700">
                        <i className="fas fa-users" aria-hidden="true"></i>
                    </div>
                    <div>
                        <p className="text-sm font-medium text-slate-500">Team members</p>
                        <p className="text-2xl font-bold text-slate-900">{staff.length}</p>
                    </div>
                </div>
                <div className="flex items-center gap-4 rounded-2xl border border-indigo-100 bg-white p-5 shadow-sm">
                    <div className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-indigo-50 text-xl text-indigo-700">
                        <i className="fas fa-briefcase" aria-hidden="true"></i>
                    </div>
                    <div>
                        <p className="text-sm font-medium text-slate-500">Different roles</p>
                        <p className="text-2xl font-bold text-slate-900">{roles.length}</p>
                    </div>
                </div>
            </section>

            <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
                <div className="border-b border-slate-100 px-5 py-5 md:px-6">
                    <h2 className="text-lg font-bold text-slate-900">Your staff</h2>
                    <p className="mt-1 text-sm text-slate-500">
                        Search by name, phone, role, or address.
                    </p>
                    <div className="mt-4 grid gap-3 md:grid-cols-[minmax(0,1fr)_240px]">
                        <div className="relative">
                            <label htmlFor="staff-search" className="sr-only">Search staff</label>
                            <i className="fas fa-search absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" aria-hidden="true"></i>
                            <input
                                id="staff-search"
                                type="search"
                                value={search}
                                onChange={(event) => setSearch(event.target.value)}
                                placeholder="Type a name, phone, role, or address"
                                className="min-h-11 w-full rounded-xl border border-slate-300 bg-slate-50 py-2 pl-10 pr-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-teal-600 focus:bg-white focus:ring-4 focus:ring-teal-100"
                            />
                        </div>
                        <div>
                            <label htmlFor="staff-role-filter" className="sr-only">Filter by role</label>
                            <select
                                id="staff-role-filter"
                                value={roleFilter}
                                onChange={(event) => setRoleFilter(event.target.value)}
                                className="min-h-11 w-full rounded-xl border border-slate-300 bg-white px-3 text-sm text-slate-700 outline-none focus:border-teal-600 focus:ring-4 focus:ring-teal-100"
                            >
                                <option value="all">All roles</option>
                                {roles.map((role) => (
                                    <option key={role} value={role}>{role}</option>
                                ))}
                            </select>
                        </div>
                    </div>
                    <p className="mt-3 text-xs text-slate-500" aria-live="polite">
                        Showing {filteredStaff.length} of {staff.length} team members
                    </p>
                </div>

                {showAddStaffPopup && (
                    <AddStaffPopup
                        onClose={() => setShowAddStaffPopup(false)}
                        onAdd={handleAddStaff}
                    />
                )}

                {filteredStaff.length === 0 ? (
                    <div className="px-5 py-14 text-center md:px-8">
                        <div className="mx-auto mb-4 grid h-14 w-14 place-items-center rounded-full bg-slate-100 text-xl text-slate-500">
                            <i className="fas fa-user-friends" aria-hidden="true"></i>
                        </div>
                        <h3 className="font-semibold text-slate-900">
                            {staff.length === 0 ? "No staff members yet" : "No matching staff"}
                        </h3>
                        <p className="mx-auto mt-1 max-w-md text-sm text-slate-500">
                            {staff.length === 0
                                ? "Add your first team member to start organizing staff details."
                                : "Try another search or role filter."}
                        </p>
                        {staff.length > 0 && (
                            <button
                                type="button"
                                onClick={() => {
                                    setSearch("");
                                    setRoleFilter("all");
                                }}
                                className="mt-4 rounded-lg px-4 py-2 text-sm font-semibold text-teal-800 hover:bg-teal-50 focus:outline-none focus:ring-4 focus:ring-teal-100"
                            >
                                Clear filters
                            </button>
                        )}
                    </div>
                ) : (
                    <>
                        <div className="space-y-3 p-4 md:hidden">
                            {filteredStaff.map((member) => (
                                <article key={member.id} className="rounded-xl border border-slate-200 p-4 shadow-sm">
                                    <div className="flex items-start gap-3">
                                        <div className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-teal-50 font-bold text-teal-800">
                                            {member.name?.trim()?.charAt(0)?.toUpperCase() || "S"}
                                        </div>
                                        <div className="min-w-0 flex-1">
                                            <h3 className="break-words font-bold text-slate-900">{member.name}</h3>
                                            <p className="mt-1 text-sm text-teal-800">{member.role}</p>
                                        </div>
                                    </div>
                                    <div className="mt-4 grid grid-cols-2 gap-3 border-t border-slate-100 pt-3">
                                        <div>
                                            <p className="text-xs text-slate-500">Mobile</p>
                                            <a href={`tel:${member.phone}`} className="mt-1 inline-block font-medium text-teal-800 underline decoration-teal-300 underline-offset-2">
                                                {member.phone}
                                            </a>
                                        </div>
                                        <div>
                                            <p className="text-xs text-slate-500">Salary</p>
                                            <p className="mt-1 font-semibold text-slate-800">{formatSalary(member.salary)}</p>
                                        </div>
                                        {member.address && (
                                            <div className="col-span-2">
                                                <p className="text-xs text-slate-500">Address</p>
                                                <p className="mt-1 text-sm text-slate-700">{member.address}</p>
                                            </div>
                                        )}
                                    </div>
                                </article>
                            ))}
                        </div>

                        <div className="hidden overflow-x-auto md:block">
                            <table className="w-full border-collapse text-left">
                                <thead className="bg-slate-50 text-xs font-semibold uppercase tracking-wide text-slate-500">
                                    <tr>
                                        <th scope="col" className="px-5 py-4">Staff member</th>
                                        <th scope="col" className="px-5 py-4">Role</th>
                                        <th scope="col" className="px-5 py-4">Mobile</th>
                                        <th scope="col" className="px-5 py-4">Address</th>
                                        <th scope="col" className="px-5 py-4 text-right">Salary</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-slate-100">
                                    {filteredStaff.map((member) => (
                                        <tr key={member.id} className="transition hover:bg-teal-50/40">
                                            <td className="px-5 py-4">
                                                <div className="flex items-center gap-3">
                                                    <div className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-teal-50 font-bold text-teal-800">
                                                        {member.name?.trim()?.charAt(0)?.toUpperCase() || "S"}
                                                    </div>
                                                    <div>
                                                        <p className="font-semibold text-slate-900">{member.name}</p>
                                                        <p className="mt-1 text-xs text-slate-500">{member.id}</p>
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="px-5 py-4">
                                                <span className="rounded-full bg-indigo-50 px-2.5 py-1 text-xs font-semibold text-indigo-700">{member.role}</span>
                                            </td>
                                            <td className="px-5 py-4">
                                                <a href={`tel:${member.phone}`} className="font-medium text-teal-800 hover:underline">{member.phone}</a>
                                            </td>
                                            <td className="max-w-xs px-5 py-4 text-sm text-slate-600">{member.address || "Not provided"}</td>
                                            <td className="px-5 py-4 text-right font-semibold text-slate-900">{formatSalary(member.salary)}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </>
                )}
            </section>
        </main>
    );
}
