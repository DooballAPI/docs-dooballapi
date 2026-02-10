# Streaming API

API สำหรับดึงไฟล์ M3U8 เพื่อเล่นวิดีโอใน Player (เช่น JWPlayer, VideoJS, AVPlayer)

## Endpoint

```http
GET /:appName/:channelId/playlist.m3u8
```

## Parameters

| Parameter | Type | คำอธิบาย |
| :--- | :--- | :--- |
| `appName` | String | ชื่อ App ของลูกค้าที่ลงทะเบียนไว้ (เช่น `demo_app`) <br> * `trial_app`: สำหรับทดสอบระบบ (จำกัดการใช้งานพร้อมกัน 1 คน) |
| `channelId` | String / Int | รหัสช่อง (Channel ID) หรือ รหัสแมตช์ (Match ID) <br> 1. **Channel ID**: เช่น `dklsport10`, `ch3hd` <br> 2. **Match ID** (New!): เช่น `550957` (ระบบจะค้นหาช่องให้อัตโนมัติ) |

## Example Usage

### กรณีใช้รหัสช่องปกติ

```http
https://liveera.live/demo_app/dklsport10/playlist.m3u8
```

### กรณีใช้ Match ID (ระบบสำรอง)

```http
https://liveera.live/demo_app/550957/playlist.m3u8
```

> **Note:** หากระบบหาช่อง `dklsport10` ไม่เจอ คุณสามารถใส่ Match ID แทนได้เลย ระบบจะดึงสัญญาณจากแมตช์นั้นมาให้ทันที
