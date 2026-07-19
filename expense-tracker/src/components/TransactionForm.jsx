import React, { useState } from "react";
import { CATEGORIES } from "../constants";

// ฟอร์มเพิ่มรายการใหม่ เก็บ state ของตัวเองแล้วส่งค่าออกผ่าน onAdd เมื่อกดบันทึก
export default function TransactionForm({ onAdd }) {
  const [form, setForm] = useState({
    type: "expense",
    category: CATEGORIES[0],
    amount: "",
    note: "",
    date: new Date().toISOString().slice(0, 10),
  });

  const handleSubmit = () => {
    if (!form.amount || isNaN(Number(form.amount)) || Number(form.amount) <= 0) return;
    onAdd({ ...form, amount: Number(form.amount) });
    setForm({ ...form, amount: "", note: "" });
  };

  return (
    <div className="mb-5 p-4 rounded-sm grid grid-cols-1 sm:grid-cols-2 gap-3 bg-ledger-paperDark border border-dashed border-ledger-gold">
      <div className="flex gap-2 sm:col-span-2">
        <button
          onClick={() => setForm((f) => ({ ...f, type: "expense" }))}
          className={`flex-1 py-2 rounded-sm text-sm border border-ledger-expense ${
            form.type === "expense" ? "bg-ledger-expense text-ledger-paper" : "text-ledger-expense"
          }`}
        >
          รายจ่าย
        </button>
        <button
          onClick={() => setForm((f) => ({ ...f, type: "income" }))}
          className={`flex-1 py-2 rounded-sm text-sm border border-ledger-income ${
            form.type === "income" ? "bg-ledger-income text-ledger-paper" : "text-ledger-income"
          }`}
        >
          รายรับ
        </button>
      </div>

      <select
        value={form.category}
        onChange={(e) => setForm((f) => ({ ...f, category: e.target.value }))}
        className="px-3 py-2 rounded-sm text-sm outline-none bg-ledger-paper border border-ledger-border text-ledger-ink"
      >
        {CATEGORIES.map((c) => (
          <option key={c} value={c}>{c}</option>
        ))}
      </select>

      <input
        type="number"
        placeholder="จำนวนเงิน (บาท)"
        value={form.amount}
        onChange={(e) => setForm((f) => ({ ...f, amount: e.target.value }))}
        className="px-3 py-2 rounded-sm text-sm outline-none font-mono bg-ledger-paper border border-ledger-border text-ledger-ink"
      />

      <input
        type="text"
        placeholder="รายละเอียด (ไม่บังคับ)"
        value={form.note}
        onChange={(e) => setForm((f) => ({ ...f, note: e.target.value }))}
        className="px-3 py-2 rounded-sm text-sm outline-none bg-ledger-paper border border-ledger-border text-ledger-ink"
      />

      <input
        type="date"
        value={form.date}
        onChange={(e) => setForm((f) => ({ ...f, date: e.target.value }))}
        className="px-3 py-2 rounded-sm text-sm outline-none font-mono bg-ledger-paper border border-ledger-border text-ledger-ink"
      />

      <button
        onClick={handleSubmit}
        className="sm:col-span-2 py-2 rounded-sm text-sm mt-1 font-semibold bg-ledger-gold text-ledger-cover"
      >
        บันทึกรายการ
      </button>
    </div>
  );
}
