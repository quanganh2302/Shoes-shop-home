// Ngày giờ theo múi giờ Việt Nam (máy chủ có thể chạy UTC).
const TZ = "Asia/Ho_Chi_Minh";
const date = new Intl.DateTimeFormat("en-GB", { timeZone: TZ, day: "2-digit", month: "2-digit", year: "numeric" });
const time = new Intl.DateTimeFormat("en-GB", { timeZone: TZ, hour: "2-digit", minute: "2-digit", hourCycle: "h23" });
const iso = new Intl.DateTimeFormat("en-CA", { timeZone: TZ, day: "2-digit", month: "2-digit", year: "numeric" });

/** dd/MM/yyyy */
export const formatDate = (value: Date) => date.format(value);
/** HH:mm dd/MM/yyyy */
export const formatDateTime = (value: Date) => `${time.format(value)} ${date.format(value)}`;
/** yyyy-MM-dd cho <input type="date"> */
export const toDateInput = (value: Date) => iso.format(value);
