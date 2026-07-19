// จัดรูปแบบตัวเลขเป็นสกุลเงินบาท ไม่มีทศนิยม
export const fmt = (n) =>
  new Intl.NumberFormat("th-TH", { minimumFractionDigits: 0, maximumFractionDigits: 0 }).format(n);

// แปลงวันที่เป็นป้ายชื่อเดือนแบบย่อ เช่น "ก.ค. 69" ใช้จัดกลุ่มกราฟรายเดือน
export const monthLabel = (dateStr) => {
  const d = new Date(dateStr);
  return d.toLocaleDateString("th-TH", { month: "short", year: "2-digit" });
};
