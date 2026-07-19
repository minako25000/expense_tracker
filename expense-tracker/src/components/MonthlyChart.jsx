import React, { useMemo } from "react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, ResponsiveContainer, Tooltip } from "recharts";
import { fmt, monthLabel } from "../utils";
import EmptyNote from "./EmptyNote";

// กราฟแท่งเปรียบเทียบรายรับ-รายจ่ายของแต่ละเดือน ช่วยดูแนวโน้มย้อนหลัง
export default function MonthlyChart({ transactions }) {
  const data = useMemo(() => {
    const map = {};
    transactions.forEach((t) => {
      const key = monthLabel(t.date);
      if (!map[key]) map[key] = { month: key, income: 0, expense: 0 };
      map[key][t.type] += t.amount;
    });
    return Object.values(map);
  }, [transactions]);

  return (
    <div className="rounded-sm p-5 bg-ledger-paper border border-ledger-border">
      <h2 className="font-mono text-sm mb-3 uppercase tracking-wider text-ledger-ink">
        รายรับ-รายจ่ายรายเดือน
      </h2>
      {data.length === 0 ? (
        <EmptyNote text="ยังไม่มีข้อมูล" />
      ) : (
        <div style={{ height: 240 }}>
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data}>
              <CartesianGrid strokeDasharray="2 3" stroke="#D9CFB4" />
              <XAxis dataKey="month" tick={{ fontSize: 11, fill: "#1C2A42" }} />
              <YAxis tick={{ fontSize: 10, fill: "#1C2A42" }} />
              <Tooltip formatter={(v) => `${fmt(v)} บาท`} contentStyle={{ fontSize: 12, borderRadius: 4 }} />
              <Bar dataKey="income" fill="#2F6B4F" radius={[2, 2, 0, 0]} name="รายรับ" />
              <Bar dataKey="expense" fill="#8B3A3A" radius={[2, 2, 0, 0]} name="รายจ่าย" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      )}
    </div>
  );
}
