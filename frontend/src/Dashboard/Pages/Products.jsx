import { useMemo, useState } from "react";
import { readInventory, saveInventory } from "../../data/products";
import ExportPopup from "../Popup/ExportPopup";
import ImportPopup from "../Popup/ImportPopup";

const PRODUCT_COLUMNS = [
    ["Product", "name"],
    ["Company", "company"],
    ["Batch", "batch"],
    ["Expiry", "expiry"],
    ["Stock", "stock"],
    ["MRP", "mrp"],
    ["PTR", "ptr"],
    ["PTS", "pts"],
];

function parseCsv(text) {
    const rows = [];
    let row = [];
    let field = "";
    let insideQuotes = false;

    for (let index = 0; index < text.length; index += 1) {
        const character = text[index];

        if (insideQuotes) {
            if (character === '"' && text[index + 1] === '"') {
                field += '"';
                index += 1;
            } else if (character === '"') {
                insideQuotes = false;
            } else {
                field += character;
            }
        } else if (character === '"' && field.length === 0) {
            insideQuotes = true;
        } else if (character === ",") {
            row.push(field);
            field = "";
        } else if (character === "\n" || character === "\r") {
            if (character === "\r" && text[index + 1] === "\n") index += 1;
            row.push(field);
            if (row.some((cell) => cell.trim())) rows.push(row);
            row = [];
            field = "";
        } else {
            field += character;
        }
    }

    if (insideQuotes) {
        throw new Error("The CSV has an unfinished quoted field. Check the file and try again.");
    }

    row.push(field);
    if (row.some((cell) => cell.trim())) rows.push(row);
    return rows;
}

function parseInventoryCsv(text) {
    const rows = parseCsv(text);
    if (rows.length < 2) {
        throw new Error("The CSV has no product rows to import.");
    }

    const headers = rows[0].map((header) =>
        header.replace(/^\uFEFF/, "").trim().toLowerCase()
    );
    const requiredColumns = ["product", "company", "batch", "expiry", "stock", "mrp", "ptr"];
    const missingColumns = requiredColumns.filter((column) => !headers.includes(column));
    if (missingColumns.length) {
        throw new Error(`Missing required CSV columns: ${missingColumns.join(", ")}.`);
    }

    const columnIndex = (column) => headers.indexOf(column);
    const importedProducts = [];

    rows.slice(1).forEach((cells, rowIndex) => {
        const read = (column) => {
            const index = columnIndex(column);
            return index < 0 ? "" : (cells[index] || "").trim();
        };
        const productName = read("product");
        if (!productName) {
            throw new Error(`Product name is missing on CSV row ${rowIndex + 2}.`);
        }

        const company = read("company");
        const batch = read("batch");
        const expiry = read("expiry");
        if (!company || !batch || !expiry) {
            throw new Error(`Company, batch, or expiry is missing on CSV row ${rowIndex + 2}.`);
        }

        const stockText = read("stock");
        const mrpText = read("mrp");
        const ptrText = read("ptr");
        if (!stockText || !mrpText || !ptrText) {
            throw new Error(`Stock, MRP, or PTR is missing on CSV row ${rowIndex + 2}.`);
        }
        const stock = Number(stockText);
        const mrp = Number(mrpText);
        const ptr = Number(ptrText);
        const ptsText = read("pts");
        const pts = ptsText ? Number(ptsText) : null;
        if (
            !Number.isFinite(stock) || stock < 0 ||
            !Number.isFinite(mrp) || mrp < 0 ||
            !Number.isFinite(ptr) || ptr < 0 ||
            (pts !== null && (!Number.isFinite(pts) || pts < 0))
        ) {
            throw new Error(`Stock or price is invalid on CSV row ${rowIndex + 2}.`);
        }

        importedProducts.push({
            id: `import-${Date.now().toString(36)}-${rowIndex}`,
            name: productName,
            company,
            batch,
            expiry,
            stock,
            mrp,
            ptr,
            pts,
        });
    });

    return importedProducts;
}

function escapeHtml(value) {
    return String(value ?? "")
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#39;");
}

function downloadBlob(blob, filename) {
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = filename;
    link.click();
    URL.revokeObjectURL(url);
}

export default function Products() {
    const [products, setProducts] = useState(readInventory);
    const [search, setSearch] = useState("");
    const [showExport, setShowExport] = useState(false);
    const [showImport, setShowImport] = useState(false);
    const [importFile, setImportFile] = useState(null);
    const [company, setCompany] = useState("all");
    const [importError, setImportError] = useState("");
    const [feedback, setFeedback] = useState("");

    const companies = useMemo(
        () => ["all", ...new Set(products.map((product) => product.company).filter(Boolean))],
        [products]
    );
    const filteredProducts = useMemo(() => {
        const query = search.trim().toLowerCase();
        return products.filter((product) =>
            (company === "all" || product.company === company) &&
            [product.name, product.company, product.batch, product.expiry]
                .some((value) => String(value || "").toLowerCase().includes(query))
        );
    }, [company, products, search]);

    const stockTotal = products.reduce((sum, product) => sum + Number(product.stock || 0), 0);
    const lowStockCount = products.filter((product) => Number(product.stock || 0) <= 20).length;

    const closeImport = () => {
        setShowImport(false);
        setImportFile(null);
        setImportError("");
    };

    const exportCSV = () => {
        const csvRows = [
            PRODUCT_COLUMNS.map(([label]) => label),
            ...filteredProducts.map((product) =>
                PRODUCT_COLUMNS.map(([, key]) => product[key] ?? "")
            ),
        ];
        const csv = csvRows
            .map((row) => row.map((value) => `"${String(value).replace(/"/g, '""')}"`).join(","))
            .join("\r\n");
        downloadBlob(new Blob(["\uFEFF", csv], { type: "text/csv;charset=utf-8;" }), "products-stock.csv");
        setShowExport(false);
        setFeedback(`${filteredProducts.length} products exported as CSV.`);
    };

    const exportExcel = () => {
        const header = PRODUCT_COLUMNS.map(([label]) => `<th>${escapeHtml(label)}</th>`).join("");
        const rows = filteredProducts.map((product) =>
            `<tr>${PRODUCT_COLUMNS.map(([, key]) => `<td>${escapeHtml(product[key])}</td>`).join("")}</tr>`
        ).join("");
        const workbook = `<html><head><meta charset="utf-8"></head><body><table><thead><tr>${header}</tr></thead><tbody>${rows}</tbody></table></body></html>`;
        downloadBlob(
            new Blob([workbook], { type: "application/vnd.ms-excel;charset=utf-8;" }),
            "products-stock.xls"
        );
        setShowExport(false);
        setFeedback(`${filteredProducts.length} products exported as Excel.`);
    };

    const exportPDF = () => {
        const printWindow = window.open("", "_blank", "width=900,height=700");
        if (!printWindow) {
            setFeedback("Allow pop-ups in your browser to print or save the product report as PDF.");
            setShowExport(false);
            return;
        }

        const header = PRODUCT_COLUMNS.map(([label]) => `<th>${escapeHtml(label)}</th>`).join("");
        const rows = filteredProducts.map((product) =>
            `<tr>${PRODUCT_COLUMNS.map(([, key]) => `<td>${escapeHtml(product[key])}</td>`).join("")}</tr>`
        ).join("");
        printWindow.document.write(`
            <html>
                <head>
                    <title>Products Stock</title>
                    <style>
                        body { font-family: Arial, sans-serif; padding: 24px; }
                        table { width: 100%; border-collapse: collapse; font-size: 12px; }
                        th, td { border: 1px solid #cbd5e1; padding: 8px; text-align: left; }
                        th { background: #f1f5f9; }
                    </style>
                </head>
                <body>
                    <h2>Products Stock Report</h2>
                    <table><thead><tr>${header}</tr></thead><tbody>${rows}</tbody></table>
                </body>
            </html>
        `);
        printWindow.document.close();
        printWindow.focus();
        printWindow.print();
        setShowExport(false);
    };

    const handleImport = async () => {
        if (!importFile) return;

        setImportError("");
        try {
            const importedProducts = parseInventoryCsv(await importFile.text());
            saveInventory(importedProducts);
            setProducts(importedProducts);
            setCompany("all");
            setSearch("");
            setFeedback(`${importedProducts.length} products imported. Your previous inventory was replaced.`);
            closeImport();
        } catch (error) {
            setImportError(
                error instanceof Error
                    ? error.message
                    : "The product file could not be imported. Check the CSV and try again."
            );
        }
    };

    return (
        <main className="mx-auto mt-6 mb-24 min-h-screen max-w-7xl md:mt-10 md:px-4 md:mb-0">
            <header className="mb-6 overflow-hidden rounded-2xl bg-gradient-to-r from-teal-900 via-teal-800 to-emerald-700 p-5 text-white shadow-lg md:p-7">
                <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
                    <div>
                        <p className="text-xs font-bold uppercase tracking-[0.18em] text-teal-100">Inventory</p>
                        <h1 className="mt-2 flex items-center gap-3 text-2xl font-bold md:text-3xl">
                            <i className="fas fa-boxes-stacked" aria-hidden="true"></i>
                            Products
                        </h1>
                        <p className="mt-2 max-w-xl text-sm leading-6 text-teal-50">
                            Keep an eye on batches, expiry dates, stock levels, and pricing.
                        </p>
                    </div>
                    <div className="flex flex-col gap-2 sm:flex-row">
                        <button
                            type="button"
                            onClick={() => {
                                setFeedback("");
                                setShowImport(true);
                            }}
                            className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-white/40 bg-white/10 px-5 py-3 font-semibold text-white transition hover:bg-white/20 focus:outline-none focus:ring-4 focus:ring-white/30"
                        >
                            <i className="fas fa-file-import" aria-hidden="true"></i>
                            Import products
                        </button>
                        <button
                            type="button"
                            onClick={() => {
                                setFeedback("");
                                setShowExport(true);
                            }}
                            className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-white px-5 py-3 font-semibold text-teal-900 shadow-sm transition hover:bg-teal-50 focus:outline-none focus:ring-4 focus:ring-white/30"
                        >
                            <i className="fas fa-file-export" aria-hidden="true"></i>
                            Export products
                        </button>
                    </div>
                </div>
            </header>

            {feedback && (
                <p role="status" className="mb-5 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-800">
                    <i className="fas fa-circle-check mr-2" aria-hidden="true"></i>{feedback}
                </p>
            )}

            <section aria-label="Inventory summary" className="mb-6 grid gap-4 sm:grid-cols-3">
                <div className="flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                    <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-teal-50 text-xl text-teal-700">
                        <i className="fas fa-capsules" aria-hidden="true"></i>
                    </span>
                    <div>
                        <p className="text-sm font-medium text-slate-500">Product batches</p>
                        <p className="text-2xl font-bold text-slate-900">{products.length}</p>
                    </div>
                </div>
                <div className="flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                    <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-indigo-50 text-xl text-indigo-700">
                        <i className="fas fa-cubes" aria-hidden="true"></i>
                    </span>
                    <div>
                        <p className="text-sm font-medium text-slate-500">Units in stock</p>
                        <p className="text-2xl font-bold text-slate-900">{stockTotal.toLocaleString("en-IN")}</p>
                    </div>
                </div>
                <div className="flex items-center gap-4 rounded-2xl border border-amber-100 bg-white p-5 shadow-sm">
                    <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-amber-50 text-xl text-amber-700">
                        <i className="fas fa-triangle-exclamation" aria-hidden="true"></i>
                    </span>
                    <div>
                        <p className="text-sm font-medium text-slate-500">Low stock (20 or less)</p>
                        <p className="text-2xl font-bold text-slate-900">{lowStockCount}</p>
                    </div>
                </div>
            </section>

            <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
                <div className="border-b border-slate-100 p-5 md:p-6">
                    <div className="flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
                        <div>
                            <h2 className="text-lg font-bold text-slate-900">Product stock list</h2>
                            <p className="mt-1 text-sm text-slate-500">Search products or filter the list by company.</p>
                        </div>
                        <p className="text-sm text-slate-500" aria-live="polite">
                            Showing <strong className="text-slate-900">{filteredProducts.length}</strong> of {products.length}
                        </p>
                    </div>
                    <div className="mt-4 grid gap-3 md:grid-cols-[minmax(0,1fr)_260px]">
                        <div className="relative">
                            <label htmlFor="products-search" className="sr-only">Search products</label>
                            <i className="fas fa-search absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" aria-hidden="true"></i>
                            <input
                                id="products-search"
                                type="search"
                                value={search}
                                onChange={(event) => setSearch(event.target.value)}
                                placeholder="Search product, company, batch, or expiry"
                                className="min-h-11 w-full rounded-xl border border-slate-300 bg-slate-50 py-2 pl-10 pr-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-teal-600 focus:bg-white focus:ring-4 focus:ring-teal-100"
                            />
                        </div>
                        <div>
                            <label htmlFor="products-company-filter" className="sr-only">Filter by company</label>
                            <select
                                id="products-company-filter"
                                value={company}
                                onChange={(event) => setCompany(event.target.value)}
                                className="min-h-11 w-full rounded-xl border border-slate-300 bg-white px-3 text-sm text-slate-700 outline-none focus:border-teal-600 focus:ring-4 focus:ring-teal-100"
                            >
                                {companies.map((item) => (
                                    <option key={item} value={item}>
                                        {item === "all" ? "All companies" : item}
                                    </option>
                                ))}
                            </select>
                        </div>
                    </div>
                </div>

                {showImport && (
                    <ImportPopup
                        open={showImport}
                        file={importFile}
                        error={importError}
                        onFileChange={(event) => {
                            setImportFile(event.target.files?.[0] || null);
                            setImportError("");
                        }}
                        onImport={handleImport}
                        onClose={closeImport}
                    />
                )}
                <ExportPopup
                    open={showExport}
                    title="Export products"
                    onClose={() => setShowExport(false)}
                    onExportPDF={exportPDF}
                    onExportExcel={exportExcel}
                    onExportCSV={exportCSV}
                />

                {filteredProducts.length === 0 ? (
                    <div className="px-5 py-14 text-center">
                        <div className="mx-auto mb-4 grid h-14 w-14 place-items-center rounded-full bg-slate-100 text-xl text-slate-500">
                            <i className="fas fa-box-open" aria-hidden="true"></i>
                        </div>
                        <h3 className="font-semibold text-slate-900">
                            {products.length ? "No matching products" : "No products in inventory"}
                        </h3>
                        <p className="mx-auto mt-1 max-w-md text-sm text-slate-500">
                            {products.length
                                ? "Try another search or company filter."
                                : "Import a CSV file to add products to your inventory."}
                        </p>
                        {products.length > 0 && (
                            <button
                                type="button"
                                onClick={() => {
                                    setSearch("");
                                    setCompany("all");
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
                            {filteredProducts.map((product) => (
                                <article key={product.id} className="rounded-xl border border-slate-200 p-4 shadow-sm">
                                    <div className="flex items-start justify-between gap-3">
                                        <div className="min-w-0">
                                            <h3 className="break-words font-bold text-slate-900">{product.name}</h3>
                                            <p className="mt-1 text-sm text-slate-500">{product.company}</p>
                                        </div>
                                        <span className={`shrink-0 rounded-full px-2.5 py-1 text-xs font-semibold ${Number(product.stock) <= 20 ? "bg-rose-50 text-rose-700" : "bg-emerald-50 text-emerald-700"}`}>
                                            {Number(product.stock) <= 20 ? "Low stock" : "In stock"}
                                        </span>
                                    </div>
                                    <div className="mt-4 grid grid-cols-2 gap-3 border-t border-slate-100 pt-3 text-sm">
                                        <div><p className="text-xs text-slate-500">Batch</p><p className="mt-1 font-medium text-slate-800">{product.batch || "—"}</p></div>
                                        <div><p className="text-xs text-slate-500">Expiry</p><p className="mt-1 font-medium text-slate-800">{product.expiry || "—"}</p></div>
                                        <div><p className="text-xs text-slate-500">Stock</p><p className="mt-1 font-bold text-slate-900">{product.stock}</p></div>
                                        <div><p className="text-xs text-slate-500">MRP</p><p className="mt-1 font-bold text-slate-900">₹{product.mrp}</p></div>
                                        <div><p className="text-xs text-slate-500">PTR</p><p className="mt-1 text-slate-700">₹{product.ptr}</p></div>
                                        <div><p className="text-xs text-slate-500">PTS</p><p className="mt-1 text-slate-700">{product.pts ? `₹${product.pts}` : "—"}</p></div>
                                    </div>
                                </article>
                            ))}
                        </div>

                        <div className="hidden overflow-x-auto md:block">
                            <table className="w-full border-collapse text-left">
                                <thead className="bg-slate-50 text-xs font-semibold uppercase tracking-wide text-slate-500">
                                    <tr>
                                        <th scope="col" className="px-5 py-4">Product</th>
                                        <th scope="col" className="px-5 py-4">Company</th>
                                        <th scope="col" className="px-5 py-4">Batch / Expiry</th>
                                        <th scope="col" className="px-5 py-4 text-right">Stock</th>
                                        <th scope="col" className="px-5 py-4 text-right">MRP</th>
                                        <th scope="col" className="px-5 py-4 text-right">PTR</th>
                                        <th scope="col" className="px-5 py-4 text-right">PTS</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-slate-100">
                                    {filteredProducts.map((product) => (
                                        <tr key={product.id} className="transition hover:bg-teal-50/40">
                                            <td className="px-5 py-4 font-semibold text-slate-900">{product.name}</td>
                                            <td className="px-5 py-4 text-sm text-slate-700">{product.company}</td>
                                            <td className="px-5 py-4">
                                                <p className="text-sm font-medium text-slate-800">{product.batch || "—"}</p>
                                                <p className="mt-1 text-xs text-slate-500">Exp: {product.expiry || "—"}</p>
                                            </td>
                                            <td className="px-5 py-4 text-right">
                                                <span className={`font-bold ${Number(product.stock) <= 20 ? "text-rose-700" : "text-emerald-700"}`}>
                                                    {Number(product.stock).toLocaleString("en-IN")}
                                                </span>
                                            </td>
                                            <td className="px-5 py-4 text-right font-medium text-slate-800">₹{product.mrp}</td>
                                            <td className="px-5 py-4 text-right text-slate-700">₹{product.ptr}</td>
                                            <td className="px-5 py-4 text-right text-slate-700">{product.pts ? `₹${product.pts}` : "—"}</td>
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
