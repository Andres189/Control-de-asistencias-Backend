export const timeISO = (time) => {
    const [hours, minutes, seconds] = time.split(':').map(Number);
    const date = new Date();
    date.setUTCDate(date.getUTCDate());
    date.setUTCHours(hours, minutes, seconds || 0, 0);
    return date.toISOString();
}