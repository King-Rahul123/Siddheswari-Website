export const products = [
    {
        id: "B001",
        name: "Paracetamol 500mg",
        company: "Cipla",
        batch: "CPM241",
        expiry: "12/2026",
        stock: 320,
        mrp: 22,
        ptr: 18,
        pts: 17,
    },
    {
        id: "B002",
        name: "Amlodipine 5mg",
        company: "Sun Pharma",
        batch: "SUN311",
        expiry: "06/2025",
        stock: 12,
        mrp: 85,
        ptr: 72,
        pts: null,
    },
];

export const INVENTORY_STORAGE_KEY = "siddheswari:sample-inventory";

export function readInventory() {
    const savedInventory = localStorage.getItem(INVENTORY_STORAGE_KEY);
    if (savedInventory === null) {
        const initialInventory = products.map((product) => ({ ...product }));
        localStorage.setItem(INVENTORY_STORAGE_KEY, JSON.stringify(initialInventory));
        return initialInventory;
    }

    const inventory = JSON.parse(savedInventory);
    if (!Array.isArray(inventory)) {
        throw new Error("Saved inventory must be a product list.");
    }
    return inventory;
}

export function saveInventory(inventory) {
    localStorage.setItem(INVENTORY_STORAGE_KEY, JSON.stringify(inventory));
    window.dispatchEvent(new Event("siddheswari:inventory-updated"));
}
