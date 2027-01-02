const slugify = (value) => value
    .toLowerCase()
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

const companyEntries = (names) => names.map((name) => ({
    id: slugify(name),
    name,
    logo: "",
}));

export const defaultCompanyDirectory = [
    {
        id: "new-siddheswari",
        name: "New Siddheswari Distributors",
        logo: "/New%20Siddheswari.jpg",
        companies: companyEntries([
            "Abbott India Ltd.",
            "Abbott Health Care",
            "Ajanta Pharma Ltd.",
            "Apex Laboratories",
            "Aristo Pharmaceuticals Pvt Ltd.",
            "Ballisa",
            "Corpus Life Science Pvt Ltd.",
            "DEYS MEDICAL",
            "Dr. Reddy's Laboratories",
            "Galderma",
            "Glenmark Pharmaceuticals",
            "Greenco Biological Pvt Ltd.",
            "Hegde & Hegde",
            "Intas Pharmaceuticals",
            "IPCA Laboratories",
            "JB Chemicals & Pharmaceuticals",
            "KLM Laboratories",
            "Knockworld Pharma",
            "Lupin Limited",
            "Lyceum Life Science",
            "Martin & Harris Pvt Ltd.",
            "Merck Specialities & Procter & Gamble Health Care Ltd.",
            "MSN Labs",
            "Mudi Mundi Pharma",
            "P.L Pharma",
            "RKG Pharma",
            "Shine Pharmaceuticals",
            "Strassenburg Pharmaceuticals",
        ]),
    },
    {
        id: "new-gita",
        name: "New Gita Enterprise",
        logo: "/New%20Gita.jpg",
        companies: companyEntries([
            "Alkem Laboratories",
            "Apple Life Science",
            "Caplet India Pvt Ltd.",
            "Cipla Ltd.",
            "D.D Pharmaceuticals",
            "Emcure Pharmaceuticals",
            "Evangel PharmaceuticalsPvt Ltd.",
            "Geno Pharmaceuticals",
            "Glowderma Lab",
            "Griffin Biogenesis Pvt Ltd.",
            "GSK",
            "ICPA",
            "Karnataka Antibiotic Pvt Ltd. (KAPL)",
            "Macleods Pharmaceuticals",
            "Mankind Pharma Ltd (All Division)",
            "Meyer Organics",
            "Smart Laboratories",
            "Smartway Wellness",
            "Sun Pharma Distributors Limited (All Division)",
            "Sun Pharma Distributors (Ranbaxy)",
            "Sun Pharma Distributors Limited (OTC)",
            "Sundyota Numandis Pharmaceuticals",
            "USV",
            "Zuventus healthcare",
        ]),
    },
    {
        id: "maa-kali",
        name: "Maa Kali Enterprise",
        logo: "/assets/Maa%20Kali.png",
        companies: [],
    },
];

export const COMPANY_DIRECTORY_STORAGE_KEY = "siddheswari:company-directory";
export const COMPANY_DIRECTORY_UPDATED_EVENT = "siddheswari:company-directory-updated";
export const MAX_DIRECTORY_LOGO_SIZE = 200 * 1024;

export function readCompanyDirectory() {
    const storedDirectory = localStorage.getItem(COMPANY_DIRECTORY_STORAGE_KEY);
    if (storedDirectory === null) {
        return defaultCompanyDirectory.map((firm) => ({
            ...firm,
            companies: firm.companies.map((company) => ({ ...company })),
        }));
    }

    const directory = JSON.parse(storedDirectory);
    if (!Array.isArray(directory)) {
        throw new Error("Saved company directory must be a list of firms.");
    }
    return directory;
}

export function saveCompanyDirectory(directory) {
    localStorage.setItem(COMPANY_DIRECTORY_STORAGE_KEY, JSON.stringify(directory));
    window.dispatchEvent(new Event(COMPANY_DIRECTORY_UPDATED_EVENT));
}
