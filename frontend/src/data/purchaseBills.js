export const PURCHASE_BILLS_STORAGE_KEY = "siddheswari:purchase-bills";

export const defaultPurchaseBills = [
    {
        billNo: "P-101",
        company: "ABC Pharma",
        date: "2026-02-01",
        items: [
            { product: "Paracetamol", qty: 100, rate: 2 },
            { product: "Vitamin C", qty: 50, rate: 5 },
        ],
    },
    {
        billNo: "P-102",
        company: "ABC Pharma",
        date: "2026-02-05",
        items: [{ product: "Cough Syrup", qty: 30, rate: 40 }],
    },
    {
        billNo: "P-201",
        company: "XYZ Med",
        date: "2026-02-03",
        items: [{ product: "Zinc Tablet", qty: 80, rate: 3 }],
    },
];

export function readPurchaseBills() {
    const storedBills = localStorage.getItem(PURCHASE_BILLS_STORAGE_KEY);
    if (storedBills === null) {
        return defaultPurchaseBills.map((bill) => ({
            ...bill,
            items: bill.items.map((item) => ({ ...item })),
        }));
    }

    const bills = JSON.parse(storedBills);
    if (!Array.isArray(bills)) {
        throw new Error("Saved purchase bills must be a list.");
    }

    return bills;
}

export function savePurchaseBills(bills) {
    localStorage.setItem(PURCHASE_BILLS_STORAGE_KEY, JSON.stringify(bills));
}
