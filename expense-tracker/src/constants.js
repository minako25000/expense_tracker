// รายชื่อหมวดหมู่และสีประจำหมวด ใช้ร่วมกันทั้งฟอร์ม กราฟ และรายการ
export const CATEGORY_COLORS = {
  "อาหาร": "#B8863B",
  "เดินทาง": "#5C7A5E",
  "ที่พัก": "#6B5B95",
  "บันเทิง": "#B14B6B",
  "ช้อปปิ้ง": "#3E7C9A",
  "สุขภาพ": "#8B3A3A",
  "เงินเดือน": "#2F6B4F",
  "อื่นๆ": "#7A6A55",
};

export const CATEGORIES = Object.keys(CATEGORY_COLORS);

export const STORAGE_KEY = "expense-tracker:transactions";

export const SEED_DATA = [
  { id: 1, type: "income", category: "เงินเดือน", amount: 35000, note: "เงินเดือนประจำเดือน", date: "2026-07-01" },
  { id: 2, type: "expense", category: "ที่พัก", amount: 8000, note: "ค่าเช่าห้อง", date: "2026-07-02" },
  { id: 3, type: "expense", category: "อาหาร", amount: 3200, note: "ค่าอาหารทั้งเดือน", date: "2026-07-05" },
  { id: 4, type: "expense", category: "เดินทาง", amount: 1500, note: "BTS + Grab", date: "2026-07-08" },
  { id: 5, type: "expense", category: "บันเทิง", amount: 900, note: "ดูหนัง", date: "2026-07-12" },
];
