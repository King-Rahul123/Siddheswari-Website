import { useEffect, useRef, useState } from "react";
import PopupModal from "./PopupModal";
import { FileInput, Input, Select, Textarea } from "./PopupFields";
import { addDeliveryRoute, readDeliveryRoutes } from "../../data/deliveryRoutes";

const formSectionClassName =
    "rounded-2xl border border-slate-200 bg-white p-4 sm:p-5";

function SectionTitle({ number, icon, title, description }) {
    return (
        <div className="mb-5 flex items-start gap-3">
            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-teal-50 text-teal-700">
                <i className={icon} aria-hidden="true"></i>
            </span>
            <div>
                <p className="text-xs font-bold uppercase tracking-wider text-teal-700">
                    Step {number}
                </p>
                <h3 className="mt-0.5 text-base font-bold text-slate-900">{title}</h3>
                <p className="mt-0.5 text-sm text-slate-500">{description}</p>
            </div>
        </div>
    );
}

export default function AddShopPopup({ onClose, onRegister }) {
    const formRef = useRef(null);
    const [routes, setRoutes] = useState(readDeliveryRoutes);
    const [selectedRoute, setSelectedRoute] = useState("");
    const [newRouteName, setNewRouteName] = useState("");
    const [showNewRouteField, setShowNewRouteField] = useState(false);
    const [routeMessage, setRouteMessage] = useState("");
    const [routeError, setRouteError] = useState("");

    useEffect(() => {
        formRef.current
            ?.querySelector("input:not([type='file'])")
            ?.focus();
    }, []);

    const handleSubmit = (event) => {
        event.preventDefault();
        const formData = new FormData(event.currentTarget);
        const addressParts = [
            formData.get("shopAddress"),
            formData.get("city"),
            formData.get("district"),
            formData.get("state"),
            formData.get("pinCode"),
        ].filter(Boolean);

        onRegister?.({
            shop: formData.get("shopName"),
            phone: formData.get("phone"),
            address: addressParts.join(", "),
            owner: formData.get("owner"),
            creditLimit: Number(formData.get("creditLimit")),
            limitDays: Number(formData.get("limitDays")),
            accountType: formData.get("accountType"),
            billingStatus: formData.get("billingStatus"),
            discount: Number(formData.get("discount")),
            route: formData.get("route"),
        });
        alert("Shop registered successfully");
        onClose();
    };

    const handleAddRoute = (event) => {
        event.preventDefault();
        const routeName = newRouteName.trim();
        if (!routeName) {
            setRouteError("Enter a route name before adding it.");
            setRouteMessage("");
            return;
        }

        const result = addDeliveryRoute(routeName);
        setRoutes(result.routes);
        setSelectedRoute(result.route);
        setNewRouteName("");
        setRouteError("");
        setRouteMessage(
            result.added
                ? `${result.route} was added and selected.`
                : `${result.route} already exists and is selected.`
        );
        setShowNewRouteField(false);
    };

    const handleFormKeyDown = (event) => {
        if (event.key !== "Enter" || event.target.closest("button")) return;

        if (event.target.name === "newDeliveryRoute") {
            handleAddRoute(event);
            return;
        }

        const form = formRef.current;
        if (!form) return;

        if (event.target.type === "checkbox") {
            event.preventDefault();
            form.requestSubmit();
            return;
        }

        const fields = Array.from(
            form.querySelectorAll(
                "input:not([type='hidden']):not([type='submit']):not([type='button']):not([type='checkbox']), select, textarea"
            )
        ).filter((field) => !field.disabled);
        const currentIndex = fields.indexOf(event.target);
        if (currentIndex === -1) return;

        event.preventDefault();
        const nextField = fields[currentIndex + 1];
        if (nextField) {
            nextField.focus();
        } else {
            form.requestSubmit();
        }
    };

    return (
        <PopupModal
            title="Register a shop"
            onClose={onClose}
            sizeClassName="max-w-6xl"
            lockBodyScroll
        >
            <form
                ref={formRef}
                onSubmit={handleSubmit}
                onKeyDown={handleFormKeyDown}
                className="space-y-4 px-5 pb-5 sm:space-y-5 sm:px-7 sm:pb-7"
            >
                <div className="rounded-2xl bg-gradient-to-r from-teal-50 to-emerald-50 p-4 sm:p-5">
                    <p className="text-sm font-semibold text-teal-950">
                        Add a new shop to your party ledger
                    </p>
                    <p className="mt-1 text-sm leading-6 text-teal-900/75">
                        Enter the shop and contact details, then provide the requested address and documents.
                        Fields marked <span className="font-bold text-rose-600">*</span> are required.
                    </p>
                </div>

                <section className={formSectionClassName}>
                    <SectionTitle
                        number="01"
                        icon="fas fa-store"
                        title="Shop and contact details"
                        description="Tell us who the shop is and how to contact them."
                    />
                    <div className="grid gap-4 sm:grid-cols-2">
                        <Input
                            label="Shop name"
                            name="shopName"
                            placeholder="e.g. HealthCare Store"
                            autoComplete="organization"
                            required
                        />
                        <Input
                            label="Mobile number"
                            name="phone"
                            type="tel"
                            inputMode="tel"
                            placeholder="Enter a contact number"
                            autoComplete="tel"
                            required
                        />
                        <Input
                            label="Proprietor name"
                            name="owner"
                            placeholder="Full name of the shop owner"
                            autoComplete="name"
                            required
                        />
                        <Input
                            label="Email address"
                            name="email"
                            type="email"
                            placeholder="name@example.com"
                            autoComplete="email"
                        />
                    </div>
                </section>

                <section className={formSectionClassName}>
                    <SectionTitle
                        number="02"
                        icon="fas fa-map-marker-alt"
                        title="Shop address"
                        description="Use the address where deliveries and visits should be made."
                    />
                    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                        <Select
                            label="State"
                            name="state"
                            required
                            options={["West Bengal", "Odisha", "Bihar", "Jharkhand"]}
                        />
                        <Select
                            label="District"
                            name="district"
                            required
                            options={["Kolkata", "Howrah", "Hooghly", "North 24 Parganas"]}
                        />
                        <Select
                            label="City"
                            name="city"
                            required
                            options={["Kolkata", "Howrah", "Chandannagar"]}
                        />
                        <Input
                            label="PIN code"
                            name="pinCode"
                            inputMode="numeric"
                            pattern="[0-9]{6}"
                            maxLength={6}
                            placeholder="6-digit PIN"
                            required
                        />
                        <div className="sm:col-span-2">
                            <Textarea
                                label="Shop address"
                                name="shopAddress"
                                required
                            />
                        </div>
                        <div className="sm:col-span-2">
                            <Textarea
                                label="Permanent address"
                                name="permanentAddress"
                                required
                            />
                        </div>
                    </div>
                </section>

                <section className={formSectionClassName}>
                    <SectionTitle
                        number="03"
                        icon="fas fa-route"
                        title="Accounts and delivery information"
                        description="Set credit, discount, account, billing, and delivery preferences."
                    />
                    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                        <Input
                            label="Credit limit (₹)"
                            name="creditLimit"
                            type="number"
                            min="0"
                            step="0.01"
                            inputMode="decimal"
                            placeholder="e.g. 25000"
                            required
                        />
                        <Input
                            label="Limit days"
                            name="limitDays"
                            type="number"
                            min="0"
                            step="1"
                            inputMode="numeric"
                            placeholder="e.g. 30"
                            required
                        />
                        <Input
                            label="Discount (%)"
                            name="discount"
                            type="number"
                            min="0"
                            max="100"
                            step="0.01"
                            inputMode="decimal"
                            placeholder="e.g. 5"
                            required
                        />
                        <Select
                            label="Account type"
                            name="accountType"
                            required
                            options={["Sundry Debtors", "Sundry Creditors"]}
                        />
                        <Select
                            label="Billing status"
                            name="billingStatus"
                            required
                            options={["Allow billing", "Pending", "Stop billing"]}
                        />
                        <div className="sm:col-span-2 lg:col-span-3">
                            <div className="flex flex-col gap-2 sm:flex-row sm:items-end">
                                <div className="min-w-0 flex-1">
                                    <Select
                                        label="Delivery route"
                                        name="route"
                                        required
                                        options={routes}
                                        value={selectedRoute}
                                        onChange={(event) => {
                                            setSelectedRoute(event.target.value);
                                            setRouteMessage("");
                                        }}
                                    />
                                </div>
                                <button
                                    type="button"
                                    aria-expanded={showNewRouteField}
                                    onClick={() => {
                                        setShowNewRouteField((isVisible) => !isVisible);
                                        setRouteError("");
                                        setRouteMessage("");
                                    }}
                                    className="min-h-11 shrink-0 rounded-xl border border-teal-200 px-4 py-2.5 font-semibold text-teal-800 transition hover:bg-teal-50 focus:outline-none focus:ring-4 focus:ring-teal-100"
                                >
                                    <i className="fas fa-plus mr-2" aria-hidden="true"></i>
                                    Add route
                                </button>
                            </div>
                            {showNewRouteField && (
                                <div className="mt-3 flex flex-col gap-2 rounded-xl border border-teal-100 bg-teal-50/60 p-3 sm:flex-row">
                                    <Input
                                        label="New route name"
                                        name="newDeliveryRoute"
                                        value={newRouteName}
                                        onChange={(event) => {
                                            setNewRouteName(event.target.value);
                                            setRouteError("");
                                            setRouteMessage("");
                                        }}
                                        placeholder="e.g. Kolkata North"
                                        autoComplete="off"
                                    />
                                    <button
                                        type="button"
                                        onClick={handleAddRoute}
                                        className="min-h-11 shrink-0 self-end rounded-xl bg-teal-700 px-4 py-2.5 font-semibold text-white transition hover:bg-teal-800 focus:outline-none focus:ring-4 focus:ring-teal-200"
                                    >
                                        Save route
                                    </button>
                                </div>
                            )}
                            {routeError && (
                                <p className="mt-2 text-sm font-medium text-rose-700" role="alert">
                                    {routeError}
                                </p>
                            )}
                            {routeMessage && (
                                <p className="mt-2 text-sm font-medium text-teal-800" role="status">
                                    {routeMessage}
                                </p>
                            )}
                        </div>
                    </div>
                    <p className="mt-4 rounded-xl bg-teal-50 px-4 py-3 text-sm leading-6 text-teal-900">
                        <strong>Credit limit</strong> is the maximum credit allowed.
                        <strong className="ml-1">Limit days</strong> is the number of days allowed for payment.
                    </p>
                </section>

                <section className={formSectionClassName}>
                    <SectionTitle
                        number="04"
                        icon="fas fa-id-card"
                        title="Identity and licences"
                        description="Enter each number and attach a clear image or PDF of its document."
                    />
                    <div className="grid gap-4 sm:grid-cols-2">
                        <div className="rounded-xl bg-slate-50 p-3 sm:p-4">
                            <div className="grid gap-4">
                                <Input
                                    label="Aadhaar number"
                                    name="aadhaarNumber"
                                    inputMode="numeric"
                                    pattern="[0-9]{12}"
                                    maxLength={12}
                                    placeholder="12-digit number"
                                    required
                                />
                                <FileInput label="Aadhaar image or PDF" required />
                            </div>
                        </div>
                        <div className="rounded-xl bg-slate-50 p-3 sm:p-4">
                            <div className="grid gap-4">
                                <Input
                                    label="PAN number"
                                    name="panNumber"
                                    pattern="[A-Za-z]{5}[0-9]{4}[A-Za-z]"
                                    maxLength={10}
                                    placeholder="e.g. ABCDE1234F"
                                    required
                                />
                                <FileInput label="PAN image or PDF" required />
                            </div>
                        </div>
                        <div className="rounded-xl bg-slate-50 p-3 sm:p-4">
                            <div className="grid gap-4">
                                <Input
                                    label="Drug licence number"
                                    name="drugLicenceNumber"
                                    placeholder="Enter licence number"
                                    required
                                />
                                <FileInput label="Drug licence image or PDF" required />
                            </div>
                        </div>
                        <div className="rounded-xl bg-slate-50 p-3 sm:p-4">
                            <div className="grid gap-4">
                                <Input
                                    label="BCDA number"
                                    name="bcdaNumber"
                                    placeholder="Enter BCDA number"
                                    required
                                />
                                <FileInput label="BCDA image or PDF" required />
                            </div>
                        </div>
                    </div>
                    <div className="mt-4 rounded-xl border border-slate-200 bg-slate-50 p-4">
                        <div className="mb-3">
                            <h4 className="font-semibold text-slate-800">GST details</h4>
                            <p className="mt-1 text-sm text-slate-500">
                                Optional. Add these details if the shop is GST registered.
                            </p>
                        </div>
                        <div className="grid gap-4 sm:grid-cols-2">
                            <Input
                                label="GST number"
                                name="gstNumber"
                                placeholder="Enter GSTIN"
                            />
                            <FileInput label="GST image or PDF (optional)" />
                        </div>
                    </div>
                </section>

                <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                    <label className="flex cursor-pointer items-start gap-3 text-sm text-slate-700">
                        <input
                            type="checkbox"
                            required
                            className="mt-0.5 h-4 w-4 rounded border-slate-300 text-teal-700 accent-teal-700 focus:ring-teal-600"
                        />
                        <span>
                            I have checked the information and accept the{" "}
                            <strong className="text-slate-900">Terms &amp; Conditions</strong>.
                        </span>
                    </label>
                </div>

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
                        <i className="fas fa-check mr-2" aria-hidden="true"></i>
                        Register shop
                    </button>
                </div>
            </form>
        </PopupModal>
    );
}
