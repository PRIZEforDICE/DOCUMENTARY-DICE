# คู่มือการนำเว็บไซต์ขึ้น Hostinger (Deployment Guide)

โปรเจกต์นี้ถูกตั้งค่าให้รองรับทั้ง **Hostinger Web Hosting (`public_html`)**, **Hostinger Static Hosting (Git)** และ **Hostinger Node.js Web App**

---

## วิธีที่ 1: อัปโหลดไฟล์เข้า Web Hosting (`public_html` / Subdomain) — แนะนำที่สุด

1. ติดตั้งและ Build โปรเจกต์บนเครื่อง หรือใช้ผลลัพธ์จากการ Build:
   ```bash
   npm install
   npm run build
   ```
2. เปิดโฟลเดอร์ `dist/` ที่ได้จากการ Build ซึ่งจะประกอบด้วย:
   - `index.html`
   - `.htaccess` (ไฟล์สำคัญสำหรับ SPA routing และตั้งค่า Cache/MIME บน Apache/LiteSpeed)
   - `robots.txt`
   - โฟลเดอร์ `assets/` (รวมไฟล์ JS/CSS และรูปภาพทั้งหมดใน `assets/aistudio/`)
3. เข้า **Hostinger hPanel -> File Manager** แล้วเปิดไปยังโฟลเดอร์ปลายทางของโดเมน (เช่น `public_html` หรือโฟลเดอร์ของ `documentary.prizefordice.com`)
4. **อัปโหลดไฟล์ทั้งหมดภายในโฟลเดอร์ `dist/`** (ไม่ใช่ทั้งโฟลเดอร์ `dist` แต่ให้ `index.html` และ `.htaccess` อยู่ที่ระดับบนสุดของโฟลเดอร์เว็บไซต์)
   > หมายเหตุ: หากอัปโหลดด้วย `.zip` แล้วแตกไฟล์บน File Manager ระบบจะคงไฟล์ `.htaccess` ไว้อย่างครบถ้วน

---

## วิธีที่ 2: Deploy ผ่าน Git บน Hostinger Node.js Web App หรือ Static Site

### กรณีเลือก **Static Website / Vite Preset**
- **Framework**: `Vite`
- **Build Command**: `npm install && npm run build`
- **Output Directory**: `dist`

### กรณีเลือก **Node.js Web App**
- **Application Startup File / Entry point**: `server.js`
- **Node.js Version (สำคัญ)**: เปลี่ยนในหน้าตั้งค่า Node.js ของ Hostinger จาก 18 เป็น **Node.js 20 หรือ 22** (แพ็กเกจ `vite`, `@vitejs/plugin-react`, `@tailwindcss/oxide`, `rolldown` ต้องการ Node 20+)
- **Build Command**: `npm install && npm run build`
- **Start Command**: `npm start` (รัน `node server.js`, เปิดพอร์ต `process.env.PORT || 3000` บน `0.0.0.0` ทันที และมี `/health` ตอบ `200 OK`)
- **ตรวจสอบหลัง Deploy**: เปิด `https://documentary.prizefordice.com/health` ต้องแสดง `OK` และตรวจสอบ **Websites → Manage → Node.js → Runtime logs** หลังกด Restart
