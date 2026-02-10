# Public Data APIs

API สำหรับดึงข้อมูลประกอบการแสดงผล เช่น รายชื่อช่อง และ ตารางการแข่งขัน

## Get All Channels

ดึงรายชื่อช่องทั้งหมดที่มีในระบบ เพื่อนำไปสร้างเมนูเลือกช่อง

### Request

```http
GET /api/channels
```

### Response Example

```json
[
  {
    "id": "dklsport10",
    "name": "DKL Sport 10"
  },
  {
    "id": "ch3hd",
    "name": "Channel 3 HD"
  }
]
```

---

## Get Channels by Category

ดึงรายชื่อช่องตามหมวดหมู่ (Category ID)

### Request

```http
GET /api/channels/category/:id
```

---

## Get Fixtures (ตารางการแข่งขัน)

ดึงข้อมูลตารางการแข่งขันฟุตบอล ผลบอลสด และลิงค์ถ่ายทอดสด (อัปเดต Real-time)

### Request

```http
GET /api/fixtures
```

### Response Structure

- `id`: รหัสแมตช์ (สามารถนำไปใช้เป็น `channelId` ใน Streaming API ได้)
- `status_short`: สถานะการแข่งขัน (`NS`=ยังไม่เริ่ม, `1H`/`2H`=กำลังแข่ง, `FT`=จบแล้ว)
- `channel`: รหัสช่องที่ถ่ายทอดสด
- `team_home` / `team_away`: ข้อมูลทีมเหย้า-เยือน (ชื่อ, โลโก้)

### Response Example

```json
{
  "2026-02-08": [
    {
      "id": 550957,
      "league": 136,
      "event_time": "2026-02-08 21:00:00+07",
      "status_short": "1H",
      "channel": "dklsport10",
      "team_home_name": "Liverpool",
      "team_home_logo": "//liveera.live/api/image_proxy?url=...",
      "team_away_name": "Man Utd",
      "team_away_logo": "//liveera.live/api/image_proxy?url=..."
    }
  ]
}
```

---

## Get Live Fixtures

ดึงรายการฟุตบอลที่กำลังแข่งขันสด (Live Only)

### Request

```http
GET /api/fixtures/live
```
