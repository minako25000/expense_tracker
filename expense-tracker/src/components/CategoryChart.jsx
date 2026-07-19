import React, { useMemo } from "react";
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from "recharts";
import { CATEGORY_COLORS } from "../constants";
import { fmt } from "../utils";
import EmptyNote from "./EmptyNote";

// กราฟวงกลมแสดงสัดส่วนรายจ่ายแยกตามหมวดหมู่ พร้อม legend ด้านล่าง
export default function CategoryChart({ transactions }) {
  const data = useMemo(() => {
    const map = {};
    transactions
      .filter((t) => t.type === "expense")
      .forEach((t) => {
        map[t.category] = (map[t.category] || 0) + t.amount;
      });
    return Object.entries(map).map(([name, value]) => ({ name, value }));
  }, [transactions]);

  return (
    <div className="rounded-sm p-5 bg-ledger-paper border border-ledger-border">
      <h2 className="font-mono text-sm mb-3 uppercase tracking-wider text-ledger-ink">
        รายจ่ายตามหมวดหมู่
      </h2>
      {data.length === 0 ? (
        <EmptyNote text="ยังไม่มีรายจ่าย" />
      ) : (
        <>
          <div style={{ height: 240 }}>
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={data} dataKey="value" nameKey="name" cx="50%" cy="50%" innerRadius={50} outerRadius={85} paddingAngle={2}>
                  {data.map((entry, i) => (
                    <Cell key={i} fill={CATEGORY_COLORS[entry.name] || "#7A6A55"} />
                  ))}
                </Pie>
                <Tooltip formatter={(v, n) => [`${fmt(v)} บาท`, n]} contentStyle={{ fontSize: 12, borderRadius: 4 }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="flex flex-wrap gap-x-3 gap-y-1 mt-2 justify-center">
            {data.map((entry) => (
              <div key={entry.name} className="flex items-center gap-1.5">
                <span
                  className="inline-block rounded-full w-2 h-2"
                  style={{ background: CATEGORY_COLORS[entry.name] || "#7A6A55" }}
                />
                <span className="text-[11px] text-ledger-ink">{entry.name}</span>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
