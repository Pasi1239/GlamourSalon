const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const path = require('path');
const db = require('./db'); // අර අපි හදපු database file එක

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(bodyParser.json());
app.use(express.static(path.join(__dirname, 'public')));

// ─── API Routes ───

// Appointment එකක් ඇතුළත් කිරීම
app.post('/api/appointments', async (req, res) => {
  try {
    const appointment = await db.saveAppointment(req.body);
    res.json({ success: true, data: appointment });
  } catch (err) {
    console.error('Booking Error:', err);
    res.status(500).json({ success: false, message: 'Could not save appointment.' });
  }
});

// බුක් කරපු slots ලබාගැනීම
app.get('/api/slots', async (req, res) => {
  const { date } = req.query;
  const allSlots = [
    '09:00', '09:30', '10:00', '10:30', '11:00', '11:30',
    '12:00', '13:00', '13:30', '14:00', '14:30', '15:00',
    '15:30', '16:00', '16:30', '17:00', '17:30', '18:00'
  ];

  try {
    const bookedTimes = await db.getBookedSlots(date);
    const slots = allSlots.map(t => ({
      time: t,
      available: !bookedTimes.includes(t)
    }));
    res.json({ success: true, slots });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Could not load slots.' });
  }
});

app.listen(PORT, () => {
  console.log(`🚀 Salon Server running on http://localhost:${PORT}`);
  console.log(`� Database Status: ${db.isConnected() ? 'ONLINE' : 'OFFLINE (Memory Mode)'}`);
});
