export const dateISO = (date) => {
    const d = new Date(date);
    return d.toISOString();
}