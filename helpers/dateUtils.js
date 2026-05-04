
//Convierte a HH:MM compatible con la base de datos
export const toTimeOnlyDate = (dateInput) => {
    const date = new Date(dateInput)
    const timeOnly = new Date(0)
    timeOnly.setUTCHours(date.getUTCHours(), date.getUTCMinutes(), date.getUTCSeconds())
    return timeOnly
};