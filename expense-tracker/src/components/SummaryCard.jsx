import React from "react";

// การ์ดสรุปตัวเลขเดียว ใช้ซ้ำสำหรับ รายรับรวม / รายจ่ายรวม / คงเหลือ
export default function SummaryCard({ label, value, icon, color }) {
  return (
    <div className="rounded-sm p-4 flex items-center justify-between bg-ledger-paper border border-ledger-border">
      <div>
        <div className="font-mono text-[11px] tracking-wide text-ledger-muted">
          {label.toUpperCase()}
        </div>
        <div className="font-display text-2xl mt-0.5" style={{ color }}>
          ฿{new Intl.NumberFormat("th-TH").format(value)}
        </div>
      </div>
      <div
        className="rounded-full p-2.5 flex items-center justify-center"
        style={{ background: `${color}1A`, color }}
      >
        {icon}
      </div>
    </div>
  );
}
