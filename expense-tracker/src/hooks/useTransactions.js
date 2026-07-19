import { useState, useEffect } from "react";
import { STORAGE_KEY, SEED_DATA } from "../constants";

// จัดการ state ของรายการทั้งหมด + บันทึกลง localStorage อัตโนมัติทุกครั้งที่เปลี่ยนแปลง
// ทำให้ข้อมูลไม่หายเมื่อรีเฟรชหน้า หรือปิด-เปิดเบราว์เซอร์ใหม่
export function useTransactions() {
  const [transactions, setTransactions] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : SEED_DATA;
    } catch {
      // ถ้าข้อมูลใน localStorage เสียหายหรืออ่านไม่ได้ ใช้ข้อมูลตัวอย่างแทน
      return SEED_DATA;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(transactions));
    } catch {
      // เงียบไว้ถ้าบันทึกไม่สำเร็จ (เช่น localStorage เต็ม) ไม่ให้แอปพัง
    }
  }, [transactions]);

  const addTransaction = (entry) => {
    setTransactions((prev) => [...prev, { id: Date.now(), ...entry }]);
  };

  const removeTransaction = (id) => {
    setTransactions((prev) => prev.filter((t) => t.id !== id));
  };

  return { transactions, addTransaction, removeTransaction };
}
