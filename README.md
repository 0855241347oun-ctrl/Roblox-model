# Roblox 3D Hoodie Studio

สตูดิโอออกแบบและดูตัวอย่างเสื้อฮู้ด 3 มิติสำหรับ Roblox R15 แบบเรียลไทม์บนเว็บ (Three.js + PBR Canvas Textures) พร้อม **ลายผ้าพื้นฐานในตัว (9 ลาย)**, **สตูดิโอสติกเกอร์หลายชิ้น (4 โซนทั่วตัว + คลิกลากวางบนโมเดล 3D ได้โดยตรง)**, ระบบ **Auto-Rigging & Manual Bone Editor** (โครงกระดูก R15 + Skin Weights + Roblox Cage), ส่งออกไฟล์ 3 มิติแบบมีกระดูก (**Skinned `.GLB`**) / `.OBJ`, เทมเพลตเสื้อ Classic 2D ขนาด `585x559` PNG และสคริปต์ Blender Python

---

## วิธีเปิดใช้งาน 3D Studio Viewer

สามารถใช้งานออนไลน์ผ่าน GitHub Pages ได้ทันทีที่:
**`https://0855241347oun-ctrl.github.io/Roblox-model/`**

หรือรันบนเครื่องของคุณเองในโฟลเดอร์ `C:\Projact\roblox-3d-hoodie` (จำเป็นต้องเปิดผ่าน Local HTTP Server เพราะเว็บแอปใช้ **ES Modules (`importmap`)** โหลด Three.js v0.170.0 และโมดูลภายใน จึงไม่สามารถดับเบิลคลิกเปิดไฟล์ `index.html` แบบ `file://` โดยตรงได้):

### วิธีที่ 1: ดับเบิลคลิก `start-studio.bat` (ง่ายที่สุด)
1. เปิดโฟลเดอร์ `C:\Projact\roblox-3d-hoodie` ใน Windows Explorer
2. ดับเบิลคลิกไฟล์ **`start-studio.bat`**
3. ระบบจะตรวจหา Python / Node.js ให้อัตโนมัติ เปิดเซิร์ฟเวอร์ที่ `http://localhost:8765` และเปิดหน้าสตูดิโอในเบราว์เซอร์ทันที (หากมีเซิร์ฟเวอร์เปิดอยู่แล้วจะเปิดแท็บเบราว์เซอร์ให้โดยไม่ชนพอร์ต ปิดหน้าต่างคำสั่งหรือกด `Ctrl+C` เพื่อหยุดเซิร์ฟเวอร์)

### วิธีที่ 2: ใช้ Python ผ่าน Terminal
```powershell
cd C:\Projact\roblox-3d-hoodie
python -m http.server 8765
```
จากนั้นเปิดเบราว์เซอร์ไปที่ `http://localhost:8765`

### วิธีที่ 3: ใช้ Node.js (`npx serve`)
```powershell
cd C:\Projact\roblox-3d-hoodie
npx serve -l 8765 .
```
จากนั้นเปิดเบราว์เซอร์ไปที่ `http://localhost:8765`

### วิธีที่ 4: ใช้ VS Code Live Server
1. เปิดโฟลเดอร์ `C:\Projact\roblox-3d-hoodie` ใน VS Code
2. คลิกขวาที่ไฟล์ `index.html` แล้วเลือก **Open with Live Server**

---

## ฟีเจอร์หลักภายใน Studio

### 1. มุมมอง 3D Viewport และเครื่องมือตรวจสอบ
- **ปรับมุมกล้องแบบลื่นไหล (OrbitControls):** คลิกซ้ายลากเพื่อหมุน, เลื่อนลูกกลิ้งเพื่อซูม, คลิกขวาลากเพื่อแพน
- **สวิตช์ความละเอียดเมช (`UGC ≤4K` vs `HD 30K`):**
  - **UGC ≤4K (ค่าเริ่มต้น):** ปรับลดจำนวนโพลิกอนของตัวฮู้ดให้อยู่ไม่เกิน **4,000 Triangles** (พร้อมป้ายสถานะสีเขียว `UGC Pass`) ตามข้อกำหนดของ Roblox Marketplace UGC โดยยังคงความโค้งมนและรายละเอียดครบถ้วนทั้งตอนฮู้ดลงและสวมฮู้ด
  - **HD 30K:** โหมดความละเอียดสูง (~30,000 Triangles) สำหรับเรนเดอร์โชว์หรือถ่ายภาพปกความละเอียดสูง สามารถสลับไปมาได้ทันทีโดยไม่เสียสี ลาย สติกเกอร์ หรือท่าทางที่ตั้งไว้
- **ปุ่มลัดมุมกล้องด่วน:**
  - `3/4 Hero` (คีย์ลัด `1`)
  - `ด้านหน้า (Front)` (คีย์ลัด `2`)
  - `ด้านหลัง (Back)` (คีย์ลัด `3`)
  - `ด้านข้าง (Side)` (คีย์ลัด `4`)
  - `ซูมฮู้ด (Hood)` (คีย์ลัด `5`)
  - `Reset` (คีย์ลัด `R`)
- **ตัวเลือกการแสดงผลด้านบน:**
  - **สวมฮู้ด / ฮู้ดลง (Hood Up / Down):** สลับโมเดลฮู้ดคลุมศีรษะกับฮู้ดพับด้านหลัง (คีย์ลัด `H`)
  - **หุ่น R15 (Mannequin On/Off):** เปิด/ปิดหุ่นจำลอง Roblox R15 (คีย์ลัด `M`)
  - **หมุนอัตโนมัติ (Auto-Rotate):** หมุนโชว์บนแท่นสตูดิโอ (คีย์ลัด `Space`)
  - **Wireframe Inspect:** ตรวจสอบโครงสร้างโพลิกอนและจำนวน Triangles (คีย์ลัด `W`)
  - **กระดูก (Bones):** เปิด/ปิดการแสดงโครงกระดูก R15 และจุดข้อต่อ (คีย์ลัด `B`)
  - **ฉากหลังสตูดิโอ (Backdrop):** สลับแสงและบรรยากาศระหว่าง `Obsidian`, `Daylight` และ `Neon`

### 2. แท็บสไตล์ (Garment Style, Presets & Colors)
- **เลือกทรงเสื้อ 4 สไตล์ (ทุกทรงผ่านเกณฑ์ `UGC ≤4K` ไม่เกิน 4,000 Tris):**
  - **เสื้อฮู้ด (`Pullover Hoodie`):** ทรงสวมหัวพร้อมฮู้ดพับ/สวม เชือกฮู้ด และกระเป๋าจิงโจ้
  - **สเวตเตอร์ ไร้ฮู้ด (`Crewneck`):** คอกลมขอบจั๊มสไตล์สตรีท เรียบเท่ ไม่มีฮู้ดและกระเป๋าหน้า
  - **แจ็คเก็ตมีฮู้ด (`Zip Hooded Jacket`):** ซิปหน้าโลหะพร้อมหัวซิป กระเป๋าแยกซ้าย-ขวา และฮู้ดพับ/สวมได้
  - **แจ็คเก็ต ไร้ฮู้ด (`Bomber Jacket`):** ปกคอตั้งขอบจั๊มสไตล์บอมเบอร์ ซิปหน้าโลหะ และกระเป๋าแยกซ้าย-ขวา
- พรีเซ็ตสตรีทแวร์ 5 สไตล์ (`Obsidian Cyber`, `Tokyo Crimson`, `Sage Minimal`, `Chrome Y2K`, `Neon Oni`)
- ปรับสีแยกส่วนอิสระ: ตัวเสื้อ, แขนเสื้อ, ขอบจั๊ม, ซับในฮู้ด, เชือกฮู้ด และกระเป๋าหน้า
- ปรับความหยาบของผิวผ้าคอตตอนฟลีซ (`Fabric Roughness`) พร้อมระบบ PBR Bump/Roughness Weave

### 3. แท็บลาย & สติกเกอร์ (Basic Patterns & Multi-Sticker Studio)
- **ลายผ้าพื้นฐานในตัว 9 ลาย (ไม่ต้องทำรูปเอง):**
  - `สีพื้นเรียบ`, `ลายขวาง (Horizontal Stripes)`, `ลายทางตรง (Pinstripes)`, `ตารางหมากรุก (Checkerboard)`, `ลายพรางสตรีท (Urban Camo)`, `ลายมัดย้อม (Acid Tie-Dye)`, `ไล่เฉดทูโทน (Two-Tone Fade)`, `ลายจุดสตรีท (Halftone Dots)` และ `ตารางกริด (Cyber Grid)`
  - ปรับ **สีลายผ้า**, **ความเข้ม (Opacity)** และ **ขนาดลาย (Scale)** ได้แบบเรียลไทม์ทั่วทั้งตัวเสื้อและแขนทั้งสองข้าง
- **ระบบสติกเกอร์หลายชิ้นทั่วตัว (4 โซนอิสระ: ด้านหน้า / ด้านหลัง / แขนซ้าย / แขนขวา):**
  - **สติกเกอร์เวกเตอร์ในตัว 12 แบบ:** ดาว Y2K, สายฟ้า, หัวใจ, เปลวไฟ, มงกุฎ, กะโหลก, ปีกนางฟ้า, หน้ายิ้มสตรีท, แมวไซเบอร์, บาร์โค้ด, เป้าเล็ง และตราญี่ปุ่น คลิกครั้งเดียวเพื่อแปะเป็นเลเยอร์ใหม่ได้ทันที
  - **เพิ่มข้อความเอง (Text Stickers):** พิมพ์ข้อความที่ต้องการ เลือกสไตล์ฟอนต์ (`Street`, `Mono`, `Serif`) และเปลี่ยนสีหมึกได้อิสระ
  - **อัปโหลดรูปภาพหลายชิ้น (Custom Image Stickers):** อัปโหลด PNG พื้นใส, JPG หรือ WebP กี่ชิ้นก็ได้เพื่อติดแยกตำแหน่งบนอก หลัง และแขนซ้าย-ขวา
  - **โหมดคลิกลากวางบนเสื้อ 3D โดยตรง:** เปิดสวิตช์ **คลิกลากวางบนเสื้อ 3D** แล้วคลิกลากบนตัวเสื้อเพื่อย้ายสติกเกอร์ข้ามโซนได้แบบเรียลไทม์ (หากลากบนพื้นหลังว่างยังสามารถหมุนมุมกล้อง 3D ได้ตามปกติ และกด `Esc` หรือปุ่มเสร็จสิ้นเพื่อออกจากโหมด)
  - **จัดการเลเยอร์และปรับแต่งละเอียด:** ย้ายลำดับชั้นเลเยอร์ขึ้น-ลงด้วยปุ่มลูกศรหรือลากวาง (Drag-and-Drop แบบ Figma), ทำซ้ำ (Duplicate), ลบ (Delete), สลับโซนพร้อมหมุนกล้องอัตโนมัติ และปรับพิกัด `X / Y`, ขนาด (`Scale`), องศาหมุน (`-180°..180°`) และความโปร่งใส (`Opacity`)
- **ลายสกรีนหลัก (Hero Graphic Print):** เลือกรูปแบบลายสกรีนสตรีทแวร์หลักหรือเลือก `เรียบหรู (ไม่สกรีนลาย)` เพื่อออกแบบด้วยลายผ้าและสติกเกอร์เองล้วนๆ

### 4. ระบบกระดูก R15: Auto-Rig & Manual Bone Editor (แท็บ "กระดูก")
- **โหมดอัตโนมัติ (Auto R15):** วางโครงกระดูก 9 ข้อต่อหลักของท่อนบน Roblox R15 (`LowerTorso`, `UpperTorso`, `Head`, `LeftUpperArm`, `LeftLowerArm`, `LeftHand`, `RightUpperArm`, `RightLowerArm`, `RightHand`) และคำนวณ Skin Weights อัตโนมัติ
- **โหมดปรับเอง (Manual Bone Editor):** คลิกเลือกข้อต่อในฉาก 3D แล้วลาก **3D Transform Gizmo** หรือปรับพิกัด `X / Y / Z` พร้อมโหมด **สมมาตร ซ้าย-ขวา (Mirror L/R)**, ปรับ **ความนุ่มนวลข้อต่อ (Smoothness)** และกด **คำนวณน้ำหนักกระดูกใหม่ (Re-Bind Skin)**
- **เครื่องมือตรวจสอบและทดสอบท่าทาง:** เปิดดูโครงกระดูก (`Show Bones`), กรงครอบ (`Inner/Outer Cage`), แผนที่น้ำหนักผ้า (`Weight Heatmap`) และทดสอบท่าทางแบบเรียลไทม์ (`ท่ายืนปกติ`, `ทดสอบเดิน`, `ทดสอบโบกมือ`, `T-Pose`, `ยกแขนขึ้น` รวมถึงสไลเดอร์ยกแขนและงอข้อศอก)

### 5. การส่งออกไฟล์ (Export to Roblox & Blender)
- **แถบตรวจสอบงบโพลิกอน Roblox UGC (UGC Budget Validator):** แสดงจำนวน Triangles ของตัวเสื้อฮู้ดเทียบกับขีดจำกัด `4,000 Tris` พร้อมแถบความคืบหน้าสีเขียว (`ผ่านเกณฑ์ Roblox UGC Marketplace`) หรือสีเหลืองอำพันพร้อมปุ่มสลับกลับเป็น `UGC ≤4K` ในคลิกเดียว
- **Skinned R15 `.GLB` / Static `.GLB`:**
  - **รวมเป็นเมชเดียว (Single Mesh · สำหรับ UGC):** เปิดไว้เป็นค่าเริ่มต้นในโหมด `UGC ≤4K` เพื่อผสานชิ้นส่วนฮู้ดทั้งหมดเป็นเมชเดียว (`Roblox_Hoodie_UGC`) พร้อมรักษา UV, Material Groups และ Skin Weights ครบถ้วนตามมาตรฐานอัปโหลด UGC
  - เลือกรวมโครงกระดูก R15 (glTF v2 `skins` ใน Bind Pose), รวม Roblox Inner/Outer Cage และรวมหุ่น R15 Mannequin พร้อมนำเข้า Blender หรือ Roblox Studio (`Avatar > Import 3D`)
- **`.OBJ` (Wavefront Mesh):** ส่งออกเมช 3 มิติใน Bind Pose
- **2D Roblox Classic Shirt (`585x559` PNG):** เรนเดอร์เทมเพลต UV มาตรฐานของ Roblox Classic Shirt โดยรวมทั้งลายผ้าพื้นฐาน สติกเกอร์ทั้ง 4 โซน และลายสกรีนหลักตรงตามภาพ 3D
- **3D Studio Snapshot (`.PNG`):** บันทึกภาพเรนเดอร์ความละเอียดสูงจากมุมกล้องปัจจุบัน

---

## การใช้งานสคริปต์ Blender (`blender/generate_roblox_hoodie.py`) เพื่อนำเข้า Roblox Studio

1. เปิดโปรแกรม **Blender 3.6+** หรือ **Blender 4.x**
2. สลับไปยังแถบ **Scripting** ด้านบน แล้วเปิดไฟล์ `C:\Projact\roblox-3d-hoodie\blender\generate_roblox_hoodie.py` (เลือกทรงเสื้อได้ผ่าน `GARMENT_TYPE = "hoodie" | "crewneck" | "jacket-hood" | "jacket"` และค่าเริ่มต้นตั้ง `DETAIL_MODE = "UGC_4K"` ไม่เกิน 4,000 Tris รวมเป็นเมชเดียว `Roblox_Hoodie_UGC` อัตโนมัติ หรือเปลี่ยนเป็น `"STUDIO_HD"` สำหรับงานเรนเดอร์ละเอียดสูง)
3. กด **Run Script** (`Alt + P`) เพื่อสร้างฮู้ด R15 พร้อม **Armature กระดูก R15**, **Vertex Groups**, **Inner/Outer Cage** และ PBR Fabric Material
4. ส่งออกเป็น `.glb` หรือ `.fbx` แล้วนำเข้า **Roblox Studio (Avatar > Import 3D)** เพื่อทดสอบด้วย **Accessory Fitting Tool**

---

## โครงสร้างโปรเจกต์

```text
roblox-3d-hoodie/
├── start-studio.bat              # ตัวเปิดใช้งาน 1 คลิกสำหรับ Windows (เปิดเซิร์ฟเวอร์ + เบราว์เซอร์)
├── index.html                    # หน้า Studio UI หลัก + Three.js importmap
├── css/
│   ├── tokens.css                # Design Tokens (สี ฟอนต์ ระยะห่าง แอนิเมชัน)
│   └── studio.css                # Layout สตูดิโอ, Floating HUD, Sticker & Rig Editor
├── js/
│   ├── app.js                    # ตัวควบคุมสถานะ UI, ลายผ้า, สติกเกอร์หลายชิ้น, กระดูก และการส่งออก
│   ├── viewer-scene.js           # ฉาก Three.js, Raycaster วางสติกเกอร์บน 3D, TransformControls & GLB Export
│   ├── rigging-engine.js         # ระบบ Auto/Manual R15 Skinning, Weight Heatmap, Cage และ Pose Engine
│   ├── hoodie-geometry.js        # โมเดลฮู้ด 3 มิติ (แยกแขนซ้าย-ขวา) + หุ่น R15 + resolveStickerZoneFromHit
│   └── texture-engine.js         # เอนจิน PBR, 9 ลายผ้าพื้นฐาน, 12 สติกเกอร์เวกเตอร์, ข้อความ/รูป และ 585x559 PNG
├── blender/
│   └── generate_roblox_hoodie.py # สคริปต์ Blender Python สร้างฮู้ด 3 มิติ + Armature + Cage สำหรับ UGC
└── README.md                     # คู่มือการใช้งานภาษาไทย
```
