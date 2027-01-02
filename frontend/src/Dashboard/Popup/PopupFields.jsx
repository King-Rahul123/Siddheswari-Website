import { useId } from "react";

const fieldClassName =
    "w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-teal-600 focus:ring-4 focus:ring-teal-100";

export function Input({ label, type = "text", required, name, ...inputProps }) {
    const generatedId = useId();
    const id = name || generatedId;

    return (
        <div>
            {label && (
                <label htmlFor={id} className="mb-1.5 block text-sm font-semibold text-slate-700">
                    {label} {required && <span className="text-rose-600" aria-hidden="true">*</span>}
                </label>
            )}
            <input
                id={id}
                name={name}
                type={type}
                required={required}
                aria-required={required || undefined}
                className={fieldClassName}
                {...inputProps}
            />
        </div>
    );
}

export function Textarea({ label, required, name, defaultValue }) {
    const generatedId = useId();
    const id = name || generatedId;

    return (
        <div>
            <label htmlFor={id} className="mb-1.5 block text-sm font-semibold text-slate-700">
                {label} {required && <span className="text-rose-600" aria-hidden="true">*</span>}
            </label>
            <textarea id={id} name={name} rows="3" required={required} aria-required={required || undefined} defaultValue={defaultValue} className={fieldClassName} />
        </div>
    );
}

export function FileInput({ label, required }) {
    const id = label.toLowerCase().replace(/[^a-z0-9]+/g, "-");
    return (
        <div>
            <label htmlFor={id} className="mb-1.5 block text-sm font-semibold text-slate-700">
                {label} {required && <span className="text-rose-600" aria-hidden="true">*</span>}
            </label>
            <input
                id={id}
                type="file"
                accept="image/*,.pdf"
                required={required}
                aria-required={required || undefined}
                className="w-full rounded-xl border border-slate-300 bg-white p-2 text-sm text-slate-600 file:mr-3 file:rounded-lg file:border-0 file:bg-teal-50 file:px-3 file:py-2 file:font-semibold file:text-teal-800 hover:file:bg-teal-100"
            />
        </div>
    );
}

export function Select({ label, options = [], required, name, value, onChange }) {
    const generatedId = useId();
    const id = name || generatedId;

    return (
        <div>
            <label htmlFor={id} className="mb-1.5 block text-sm font-semibold text-slate-700">
                {label} {required && <span className="text-rose-600" aria-hidden="true">*</span>}
            </label>
            <select
                id={id}
                name={name}
                required={required}
                aria-required={required || undefined}
                value={value}
                onChange={onChange}
                className={fieldClassName}
            >
                <option value="">Select {label}</option>
                {options.map((option) => <option key={option} value={option}>{option}</option>)}
            </select>
        </div>
    );
}
