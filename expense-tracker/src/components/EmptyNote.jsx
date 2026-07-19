import React from "react";

// ข้อความแสดงเมื่อยังไม่มีข้อมูลให้แสดงในกราฟหรือรายการ
export default function EmptyNote({ text }) {
  return (
    <div className="py-8 text-center font-mono text-xs text-[#B8AD8D]">
      {text}
    </div>
  );
}
