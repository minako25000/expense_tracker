import React, { useState, useMemo } from "react";
import { Plus, TrendingUp, TrendingDown, Wallet } from "lucide-react";
import { useTransactions } from "./hooks/useTransactions";
import SummaryCard from "./components/SummaryCard";
import CategoryChart from "./components/CategoryChart";
import MonthlyChart from "./components/MonthlyChart";
import TransactionForm from "./components/TransactionForm";
import TransactionList from "./components/TransactionList";

export default function App() {
  const { transactions, addTransaction, removeTransaction } = useTransactions();
  const [showForm, setShowForm] = useState(false);

  const totals = useMemo(() => {
    const income = transactions.filter((t) => t.type === "income").reduce((s, t) => s + t.amount, 0);
    const expense = transactions.filter((t) => t.type === "expense").reduce((s, t) => s + t.amount, 0);
    return { income, expense, balance: income - expense };
  }, [transactions]);

  const handleAdd = (entry) => {
    addTransaction(entry);
    setShowForm(false);
  };

  return (
    <div className="min-h-screen w-full flex items-start justify-center p-4 sm:p-8 bg-ledger-cover font-sans">
      <div className="w-full max-w-5xl">
        {/* หัวเรื่อง + ตราปั๊มยอดคงเหลือ */}
        <div className="flex items-center justify-between mb-6 px-1">
          <div>
            <h1 className="font-display text-3xl sm:text-4xl tracking-tight text-ledger-paper">
              สมุดบัญชีรายรับรายจ่าย
            </h1>
            <p className="text-sm mt-1 text-[#8B93A5]">
              บันทึกทุกธุรกรรม เห็นภาพรวมการเงินของคุณ
            </p>
          </div>
          <div
            className="hidden sm:flex items-center justify-center rounded-full border-2 border-double border-ledger-gold text-ledger-gold select-none"
            style={{ width: 88, height: 88, transform: "rotate(-8deg)" }}
          >
            <div className="text-center leading-tight font-mono">
              <div className="text-[9px] tracking-widest">BALANCE</div>
              <div className="text-[15px] font-bold">
                {new Intl.NumberFormat("th-TH").format(totals.balance)}
              </div>
              <div className="text-[8px] tracking-wide">THB</div>
            </div>
          </div>
        </div>

        {/* การ์ดสรุปยอด */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
          <SummaryCard label="รายรับรวม" value={totals.income} icon={<TrendingUp size={18} />} color="#2F6B4F" />
          <SummaryCard label="รายจ่ายรวม" value={totals.expense} icon={<TrendingDown size={18} />} color="#8B3A3A" />
          <SummaryCard label="คงเหลือ" value={totals.balance} icon={<Wallet size={18} />} color="#B8863B" />
        </div>

        {/* กราฟ */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-6">
          <CategoryChart transactions={transactions} />
          <MonthlyChart transactions={transactions} />
        </div>

        {/* รายการ + ฟอร์มเพิ่ม */}
        <div className="rounded-sm p-5 bg-ledger-paper border border-ledger-border">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-mono text-sm uppercase tracking-wider text-ledger-ink">รายการล่าสุด</h2>
            <button
              onClick={() => setShowForm((s) => !s)}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-sm text-sm bg-ledger-ink text-ledger-paper"
            >
              <Plus size={15} /> เพิ่มรายการ
            </button>
          </div>

          {showForm && <TransactionForm onAdd={handleAdd} />}

          <TransactionList transactions={transactions} onRemove={removeTransaction} />
        </div>

        <p className="text-center text-xs mt-6 text-[#5A6478]">
          ข้อมูลบันทึกอยู่ในเบราว์เซอร์นี้ (localStorage) — ไม่หายเมื่อรีเฟรชหน้า
        </p>
      </div>
    </div>
  );
}
