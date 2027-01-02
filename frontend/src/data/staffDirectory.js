export const STAFF_DIRECTORY_STORAGE_KEY = "siddheswari:staff-directory";

export function readStaffDirectory() {
    const storedDirectory = localStorage.getItem(STAFF_DIRECTORY_STORAGE_KEY);
    if (storedDirectory === null) return [];

    const directory = JSON.parse(storedDirectory);
    if (!Array.isArray(directory)) {
        throw new Error("Saved staff directory must be a list.");
    }

    return directory;
}

export function addStaffMember(member) {
    const directory = readStaffDirectory();
    const newMember = {
        ...member,
        id: `STAFF-${Date.now()}`,
    };

    localStorage.setItem(
        STAFF_DIRECTORY_STORAGE_KEY,
        JSON.stringify([...directory, newMember])
    );

    return newMember;
}
