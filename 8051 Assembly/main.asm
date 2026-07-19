; =========================================================
; Simple 8051 Assembly Project
; File: main.asm
; Description: ตัวอย่างการคำนวณเบื้องต้นด้วย 8051
;   - ลบค่าคงที่จาก accumulator
;   - ย้ายค่าไปเก็บใน register
;   - บวกค่าปกติและบวกแบบมี carry (ADDC)
;   - จัดการ bit ด้วย logical operations (ANL, ORL)
;   - เก็บ/ดึงค่าผ่าน stack (PUSH/POP)
; =========================================================

ORG 0000H

MAIN:
    MOV  A, #64H       ; โหลดค่า 0x64 เข้า Accumulator
    DEC  A              ; ลด A ลง 1 -> A = 0x63

    PUSH A              ; เก็บค่า A ไว้ใน stack
    POP  R1             ; ดึงค่ากลับมาเก็บใน R1 (R1 = 0x63)

    ADD  A, R1          ; A = A + R1
    ADDC A, R1          ; A = A + R1 + Carry (ใช้ ADDC ไม่ใช่ ADC)

    ANL  A, #0FH        ; เก็บเฉพาะ 4 bit ล่างของ A
    ORL  A, #3EH        ; OR กับ 0x3E

    PUSH A              ; เก็บผลลัพธ์ไว้ใน stack
    ANL  A, #3FH        ; เก็บเฉพาะ 6 bit ล่าง
    POP  R1             ; ดึงค่าเดิมกลับมาไว้ที่ R1
    ANL  A, R1           ; AND ระหว่าง A กับ R1

END_LOOP:
    SJMP END_LOOP        ; วนรอที่นี่ (จบโปรแกรม)

END
