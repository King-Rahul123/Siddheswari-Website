import { useState } from "react";
import { readInventory, saveInventory } from "../../data/products";
import ExportPopup from "../Popup/ExportPopup";
import ImportPopup from "../Popup/ImportPopup";

export default function Products() {
    const [products, setProducts] = useState(readInventory);
    const [search, setSearch] = useState("");
    const [showExport, setShowExport] = useState(false);
    const [showImport, setShowImport] = useState(false);
    const [importFile, setImportFile] = useState(null);
    const [company, setCompany] = useState("all");

    const companies = ["all", ...new Set(products.map(p => p.company))];

    const filteredProducts = products.filter(p =>
        (company === "all" || p.company === company) &&
        p.name.toLowerCase().includes(search.toLowerCase())
    );

    /* ================= EXPORT FUNCTIONS ================= */
    const exportCSV = () => {
        const header = [
            "Product",
            "Company",
            "Batch",
            "Expiry",
            "Stock",
            "MRP",
            "PTR",
            "PTS",
        ];

        const rows = filteredProducts.map((p) => [
            p.name,
            p.company,
            p.batch,
            p.expiry,
            p.stock,
            p.mrp,
            p.ptr,
            p.pts ?? "",
        ]);

        const csv = [header, ...rows].map((r) => r.join(",")).join("\n");
        const blob = new Blob([csv], { type: "text/csv" });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = "products-stock.csv";
        a.click();
        setShowExport(false);
    };

    const exportExcel = () => {
        let table = `
            <table border="1">
            <tr>
                <th>Product</th>
                <th>Company</th>
                <th>Batch</th>
                <th>Expiry</th>
                <th>Stock</th>
                <th>MRP</th>
                <th>PTR</th>
                <th>PTS</th>
            </tr>
        `;

        filteredProducts.forEach((p) => {
            table += `
            <tr>
                <td>${p.name}</td>
                <td>${p.company}</td>
                <td>${p.batch}</td>
                <td>${p.expiry}</td>
                <td>${p.stock}</td>
                <td>${p.mrp}</td>
                <td>${p.ptr}</td>
                <td>${p.pts ?? ""}</td>
            </tr>
            `;
        });
        table += "</table>";

        const blob = new Blob([table], {
            type: "application/vnd.ms-excel",
        });

        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = "products-stock.xls";
        a.click();
        setShowExport(false);
    };

    const exportPDF = () => {
        const win = window.open("", "", "width=900,height=700");
        win.document.write(`
            <html>
                <head>
                    <title>Products Stock</title>
                    <style>
                        table { width: 100%; border-collapse: collapse; font-size: 12px; }
                        th, td { border: 1px solid #333; padding: 6px; text-align: center; }
                        th { background: #f1f5f9; }
                    </style>
                </head>
                <body>
                    <h2>Products Stock Report</h2>
                    <table>
                    <tr>
                        <th>Product</th>
                        <th>Company</th>
                        <th>Batch</th>
                        <th>Expiry</th>
                        <th>Stock</th>
                        <th>MRP</th>
                        <th>PTR</th>
                        <th>PTS</th>
                    </tr>
                    ${filteredProducts
                        .map(
                        (p) => `
                        <tr>
                            <td>${p.name}</td>
                            <td>${p.company}</td>
                            <td>${p.batch}</td>
                            <td>${p.expiry}</td>
                            <td>${p.stock}</td>
                            <td>${p.mrp}</td>
                            <td>${p.ptr}</td>
                            <td>${p.pts ?? ""}</td>
                        </tr>
                    `
                        )
                        .join("")}
                    </table>
                </body>
            </html>
        `);
        win.document.close();
        win.print();
        setShowExport(false);
    };

    // ================= FILE UPLOAD FUNCTIONS ====================
    const handleImport = () => {
        if (!importFile) return;
        const reader = new FileReader();
        reader.onload = (e) => {
            const text = e.target.result;
            const rows = text.split("\n").slice(1);

            const uploadedProducts = rows
            .map((row) => {
                const [ name, company, batch, expiry, stock, mrp, ptr, pts, ] = row.split(",");
                if (!name) return null;
                return {
                    id: Math.random().toString(36).slice(2),
                    name: name.trim(),
                    company: company?.trim(),
                    batch: batch?.trim(),
                    expiry: expiry?.trim(),
                    stock: Number(stock),
                    mrp: Number(mrp),
                    ptr: Number(ptr),
                    pts: pts ? Number(pts) : null,
                };
            })
            .filter(Boolean);

            saveInventory(uploadedProducts);
            setProducts(uploadedProducts);

            alert(`${uploadedProducts.length} products uploaded successfully`);
            setShowImport(false);
            setImportFile(null);
        };
        reader.readAsText(importFile);
    };
    
    return (
        <div className="mt-6 mb-24 min-h-screen">
            <div className="bg-white border rounded-xl shadow-sm p-5 mb-4">
                <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
                    <div>
                        <h2 className="text-2xl font-bold text-slate-800 flex items-center gap-2"><i className="fas fa-boxes text-blue-600"></i>Products Stock</h2>
                        <p className="text-sm text-slate-500">PTR / PTS pricing • Batch & expiry tracking</p>
                    </div>

                    <div className="flex w-full md:w-auto gap-2 justify-end">
                        <button onClick={() => setShowImport(true)} className="flex-1 md:flex-none flex items-center justify-center gap-2 px-4 py-2 border rounded-lg hover:bg-slate-50"><i className="fas fa-file-import"></i>Import</button>
                        <button  onClick={() => setShowExport(true)} className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition font-medium"><i className="fas fa-file-export mr-2"></i>Export</button>
                    </div>
                    <ExportPopup
                        open={showExport}
                        title="Export Products"
                        onClose={() => setShowExport(false)}
                        onExportPDF={exportPDF}
                        onExportExcel={exportExcel}
                        onExportCSV={exportCSV}
                    />
                    <ImportPopup
                        open={showImport}
                        file={importFile}
                        onFileChange={(event) => setImportFile(event.target.files[0] || null)}
                        onImport={handleImport}
                        onClose={() => setShowImport(false)}
                    />
                </div>
            </div>

            <div className="bg-white border rounded-xl shadow-sm p-3 mb-4 flex flex-col md:flex-row gap-4 justify-between">
                <div className="relative w-full">
                    <span className="absolute left-2 top-1/2 -translate-y-1/2 text-slate-400"><i className="fas fa-search"></i></span>
                    <input type="text" placeholder="Search....." value={search} onChange={e => setSearch(e.target.value)} className="bg-gray-100 border-gray-400 form-control pl-8 pr-2 py-2 border-b border-l rounded-lg w-full" />
                </div>
                <select value={company} onChange={e => setCompany(e.target.value)} className="form-select md:w-64 bg-gray-100 rounded-lg p-2 border-b border-l border-gray-400">
                    {companies.map(c => (
                        <option key={c} value={c}>{c === "all" ? "All Companies" : c}</option>
                    ))}
                </select>
            </div>

            <div className="mb-2 text-sm mr-5 text-right">
                Showing <strong>{filteredProducts.length}</strong> items
            </div>

            {/* Table */}
            <div className="bg-white border rounded-xl shadow-sm overflow-x-auto">
                <table className="min-w-full table table-hover text-sm mb-0">
                    <thead className="bg-slate-100 text-slate-700">
                        <tr className="text-center text-sm md:text-base">
                            <th className="border py-3">Product</th>
                            <th className="border py-3">Company</th>
                            <th className="border py-3 hidden md:table-cell">Batch</th>
                            <th className="border py-3 hidden md:table-cell">Expiry</th>
                            <th className="border py-3">Stock</th>
                            <th className="border py-3">MRP</th>
                            <th className="border py-3 hidden md:table-cell">PTR</th>
                            <th className="border py-3 hidden md:table-cell">PTS</th>
                        </tr>
                    </thead>

                    <tbody className="text-center">
                        {filteredProducts.length === 0 ? (
                            <tr>
                                <td colSpan="8" className="py-10 text-slate-400">No products found</td>
                            </tr>
                            ) : (
                            filteredProducts.map(p => (
                                <tr key={p.id} className="hover:bg-gray-50 text-xs md:text-base">
                                    <td className="border px-3 py-2">{p.name}</td>
                                    <td className="border px-3 py-2">{p.company}</td>
                                    <td className="border px-3 py-2 hidden md:table-cell">{p.batch}</td>
                                    <td className="border px-3 py-2 hidden md:table-cell">{p.expiry}</td>
                                    <td className={`border px-3 py-2 font-semibold ${ p.stock <= 20 ? "text-red-600": "text-emerald-600"}`}>{p.stock}</td>
                                    <td className="border px-3 py-2">₹{p.mrp}</td>
                                    <td className="border px-3 py-2 hidden md:table-cell font-semibold text-blue-700">₹{p.ptr}</td>
                                    <td className="border px-3 py-2 hidden md:table-cell font-semibold">{p.pts ? `₹${p.pts}` : "—"}</td>
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
