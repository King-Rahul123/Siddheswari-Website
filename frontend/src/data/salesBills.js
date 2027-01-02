export const SALES_BILLS_STORAGE_KEY = "siddheswari:sales-bills";

export function readSalesBills() {
    const storedBills = localStorage.getItem(SALES_BILLS_STORAGE_KEY);
    if (storedBills === null) return [];

    const bills = JSON.parse(storedBills);
    if (!Array.isArray(bills)) {
        throw new Error("Saved sales bills must be a list.");
    }

    return bills;
}

export function saveSalesBills(bills) {
    localStorage.setItem(SALES_BILLS_STORAGE_KEY, JSON.stringify(bills));
}
