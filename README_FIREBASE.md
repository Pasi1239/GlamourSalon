# 🔥 Firebase Setup Guide – Glamour Salon

## Step 1: Firebase Project Create කරන්න

1. **https://firebase.google.com** open කරන්න
2. **"Go to console"** → **"Add project"**
3. Project name: `glamour-salon`
4. Google Analytics: Skip කරලා **"Create project"**

---

## Step 2: Firestore Database Enable කරන්න

1. Left menu → **"Firestore Database"** click
2. **"Create database"** button click
3. **"Start in test mode"** select → **"Next"**
4. Location: **`asia-south1`** select → **"Enable"**

---

## Step 3: Service Account Key Download (Server Use)

1. ⚙️ **Project Settings** (gear icon, top left) → **"Service accounts"** tab
2. **"Generate new private key"** button click
3. Download වෙන JSON file එක:
   ```
   📁 d:\KDJ web\New folder\Practis\
      └── serviceAccountKey.json   ← මෙහෙ save කරන්න
   ```
   ⚠️ **IMPORTANT**: ඔය file කිසිවෙකුට show කරන්නෙ නෑ. GitHub upload කරන්න එපා!

---

## Step 4: Firebase npm Package Install කරන්න

Terminal window open කරලා run කරන්න:

```bash
cd "d:\KDJ web\New folder\Practis"
npm install firebase-admin
```

---

## Step 5: Server Restart කරන්න

```bash
node server.js
```

Console output:
```
✅ Firebase Firestore connected!
🔥  Firebase: CONNECTED ✅
```

---

## ✅ Test කරන්නේ කොහොමද?

1. Site open: **http://localhost:3000**
2. Appointment form fill කරලා submit
3. Firebase Console → **Firestore Database** → **"appointments"** collection check කරන්න
4. ➡️ ඔයාගේ data cloud එකේ save වෙලා!

---

## 📊 Firebase Console එකෙන් Appointments බලන්නේ:

**https://console.firebase.google.com** → ඔයාගේ project → **Firestore Database**

```
appointments/          ← Collection
  ├── abc123def456/    ← Auto-generated document ID
  │   ├── name: "Priya Silva"
  │   ├── service: "Hair Coloring"
  │   ├── date: "2024-03-15"
  │   ├── time: "10:00"
  │   ├── status: "confirmed"
  │   └── createdAt: "2024-03-10T..."
  └── ...
```

---

## 🆓 Firebase Free Tier (Spark Plan):

| Feature | Free Limit |
|---------|-----------|
| Firestore reads | 50,000 / day |
| Firestore writes | 20,000 / day |
| Storage | 1 GB |
| Hosting | 10 GB / month |

**Salon website ekkata eka hari wadiya! 🎉**
