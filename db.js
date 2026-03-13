const admin = require('firebase-admin');
const path = require('path');

let db = null;
let appointmentsInMem = []; // Local storage for offline/memory mode

// මම මෙතන try...catch එකක් දැම්මා serviceAccountKey.json නැති වුනොත් error නොවී memory mode එකට වැටෙන්න
try {
    const serviceAccount = require('./serviceAccountKey.json');
    admin.initializeApp({
        credential: admin.credential.cert(serviceAccount)
    });
    db = admin.firestore();
    console.log('✅ [Firebase] Connected to Cloud Firestore!');
} catch (err) {
    console.warn('⚠️ [Firebase] serviceAccountKey.json not found. Running in MEMORY mode.');
}

// Appointment එකක් save කරන function එක
async function saveAppointment(data) {
    if (db) {
        const docRef = await db.collection('appointments').add({
            ...data,
            status: 'confirmed',
            createdAt: admin.firestore.FieldValue.serverTimestamp()
        });
        return { id: docRef.id, ...data, status: 'confirmed' };
    } else {
        // Database එක නැත්නම් temp ID එකක් එක්ක return කරනවා
        const newAppt = {
            id: Date.now().toString(),
            ...data,
            status: 'confirmed',
            createdAt: new Date().toISOString()
        };
        appointmentsInMem.push(newAppt);
        return newAppt;
    }
}

// බුක් කරපු slots බලන function එක
async function getBookedSlots(date) {
    if (db) {
        const snap = await db.collection('appointments')
            .where('date', '==', date)
            .where('status', '!=', 'cancelled')
            .get();
        return snap.docs.map(doc => doc.data().time);
    }
    // Memory mode slot check
    return appointmentsInMem
        .filter(a => a.date === date && a.status !== 'cancelled')
        .map(a => a.time);
}

// Admin: බදාදා සේරම appointments ලබාගැනීම
async function getAllAppointments() {
    if (db) {
        const snap = await db.collection('appointments')
            .orderBy('createdAt', 'desc')
            .get();
        return snap.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    }
    // Memory mode retrieval (newest first)
    return [...appointmentsInMem].reverse();
}

// Admin: Appointment එකක status එක update කිරීම (Confirm/Cancel/Delete)
async function updateAppointmentStatus(id, status) {
    if (db) {
        await db.collection('appointments').doc(id).update({ status });
        return true;
    }
    // Memory mode update
    const index = appointmentsInMem.findIndex(a => a.id === id);
    if (index !== -1) {
        appointmentsInMem[index].status = status;
        return true;
    }
    return false;
}

module.exports = { saveAppointment, getBookedSlots, getAllAppointments, updateAppointmentStatus, isConnected: () => !!db };
