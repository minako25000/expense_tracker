import React, { useMemo } from "react";
import { Trash2 } from "lucide-react";
import { CATEGORY_COLORS } from "../constants";
import { fmt } from "../utils";
import EmptyNote from "./EmptyNote";

// แสดงรายการทั้งหมดเรียงจากล่าสุดไปเก่าสุด แต่ละแถวลบได้ทันทีด้วยปุ่มถังขยะ
export default function TransactionList({ transactions, onRemove }) {
  const sorted = useMemo(
    () => [...transactions].sort((a, b) => new Date(b.date) - new Date(a.date)),
    [transactions]
  );

  if (sorted.length === 0) {
    return <EmptyNote text="ยังไม่มีรายการ เริ่มเพิ่มรายการแรกของคุณ" />;
  }

  return (
    <div className="divide-y divide-ledger-border">
      {sorted.map((t) => (
        <div key={t.id} className="flex items-center justify-between py-3 group">
          <div className="flex items-center gap-3 min-w-0">
            <span
              className="inline-block rounded-full w-2.5 h-2.5 flex-shrink-0"
              style={{ background: CATEGORY_COLORS[t.category] || "#7A6A55" }}
            />
            <div className="min-w-0">
              <div className="flex items-baseline gap-2 flex-wrap">
                <span className="text-sm text-ledger-ink">{t.note || t.category}</span>
                <span className="font-mono text-[10px] text-ledger-muted">{t.category}</span>
              </div>
              <div className="font-mono text-[11px] text-ledger-muted">{t.date}</div>
            </div>
          </div>
          <div className="flex items-center gap-3 flex-shrink-0">
            <span
              className={`font-mono text-[15px] font-semibold ${
                t.type === "income" ? "text-ledger-income" : "text-ledger-expense"
              }`}
            >
              {t.type === "income" ? "+" : "−"}{fmt(t.amount)}
            </span>
            <button
              onClick={() => onRemove(t.id)}
              className="opacity-0 group-hover:opacity-100 transition-opacity text-ledger-expense"
              aria-label="ลบรายการ"
            >
              <Trash2 size={15} />
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}
