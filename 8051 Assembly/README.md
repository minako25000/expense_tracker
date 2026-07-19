# Simple 8051 Assembly Project

โปรเจค สำหรับฝึกเขียนภาษา Assembly บนไมโครคอนโทรลเลอร์ 8051 
ทดสอบได้ด้วยโปรแกรมจำลอง **edsim51**

## เนื้อหาโปรแกรม (`main.asm`)

โปรแกรมสาธิตคำสั่งพื้นฐานของ 8051:

| คำสั่ง | ความหมาย |
|---|---|
| `MOV`  | ย้ายค่าเข้า register/accumulator |
| `DEC`  | ลดค่าลง 1 |
| `PUSH` / `POP` | เก็บ/ดึงค่าผ่าน stack |
| `ADD`  | บวกปกติ |
| `ADDC` | บวกพร้อม carry flag (**ไม่ใช่ ADC** ซึ่งไม่มีใน 8051) |
| `ANL`  | AND แบบ logical |
| `ORL`  | OR แบบ logical |
| `SJMP` | กระโดดวนซ้ำ (ใช้จบโปรแกรม) |

## วิธีรันด้วย edsim51

1. เปิดโปรแกรม edsim51
2. โหลดไฟล์ `main.asm` เข้าไป
3. กด Assemble/Compile
4. กด Run เพื่อดูผลลัพธ์ใน Accumulator และ Register

## หมายเหตุ

ข้อผิดพลาดที่พบบ่อย: การเขียน `ADC` แทน `ADDC` — ใน 8051 ไม่มีคำสั่ง `ADC` 
ต้องใช้ `ADDC A, <source>` เท่านั้นสำหรับการบวกแบบมี carry

## License

MIT
