export const PARTY_LEDGER_STORAGE_KEY = "siddheswari:party-ledger";

export function readPartyLedger() {
    const storedLedger = localStorage.getItem(PARTY_LEDGER_STORAGE_KEY);
    if (storedLedger === null) return [];

    const ledger = JSON.parse(storedLedger);
    if (!Array.isArray(ledger)) {
        throw new Error("Saved party ledger must be a list.");
    }

    return ledger;
}

export function addPartyLedgerEntry(entry) {
    const ledger = readPartyLedger();
    const newEntry = {
        ...entry,
        id: `SHOP-${Date.now()}`,
        outstanding: 0,
        remarks: "Due",
    };

    localStorage.setItem(
        PARTY_LEDGER_STORAGE_KEY,
        JSON.stringify([...ledger, newEntry])
    );

    return newEntry;
}
