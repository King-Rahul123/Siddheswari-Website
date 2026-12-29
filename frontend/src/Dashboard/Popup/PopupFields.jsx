export function Input({ label, type = "text", required }) {
    return (
        <div>
            <label className="mb-1 block text-sm font-medium text-slate-600">{label} {required && <span className="text-red-600">*</span>}</label>
            <input type={type} required={required} className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500" />
        </div>
    );
}

export function Textarea({ label, required }) {
    return (
        <div>
            <label className="mb-1 block text-sm font-medium text-slate-600">{label} {required && <span className="text-red-600">*</span>}</label>
            <textarea rows="3" required={required} className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500" />
        </div>
    );
}

export function FileInput({ label, required }) {
    return (
        <div>
            <label className="mb-1 block text-sm font-medium text-slate-600">{label} {required && <span className="text-red-600">*</span>}</label>
            <input type="file" accept="image/*,.pdf" required={required} className="w-full rounded-lg border border-gray-300 p-2 file:mr-3 file:rounded-md file:border file:border-gray-300 file:bg-slate-100 file:px-3 file:py-1 hover:file:bg-slate-200" />
        </div>
    );
}

export function Select({ label, options = [], required }) {
    return (
        <div>
            <label className="mb-1 block text-sm font-medium text-slate-600">{label} {required && <span className="text-red-600">*</span>}</label>
            <select required={required} className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500">
                <option value="">Select {label}</option>
                {options.map((option) => <option key={option} value={option}>{option}</option>)}
            </select>
        </div>
    );
}
