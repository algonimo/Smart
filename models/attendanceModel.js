const db = require('../firebase');

const Attendance = {
    async create(data) {
        if (!db) throw new Error("Database not connected");
        await db.collection('attendance').add({
            ...data,
            timestamp: new Date().toISOString()
        });
        return data;
    },

    async findExisting(studentId, classId, timeWindowStart) {
        if (!db) throw new Error("Database not connected");

        // Firestore queries are specific. 
        // For simplicity, we check if this student marked this class 'recently'
        // Ideally, query by classId AND studentId
        const snapshot = await db.collection('attendance')
            .where('studentId', '==', studentId)
            .where('classId', '==', classId)
            // .where('timestamp', '>=', timeWindowStart) // Requires composite index usually
            .get();

        // Manual filter for timestamp if index triggers error
        let exists = false;
        snapshot.forEach(doc => {
            const data = doc.data();
            if (new Date(data.timestamp) >= new Date(timeWindowStart)) {
                exists = true;
            }
        });
        return exists;
    },

    async getAll() {
        if (!db) return [];
        const snapshot = await db.collection('attendance').orderBy('timestamp', 'desc').get();
        const records = [];
        snapshot.forEach(doc => records.push(doc.data()));
        return records;
    },

    async getByStudent(studentId) {
        if (!db) return [];
        const snapshot = await db.collection('attendance')
            .where('studentId', '==', studentId)
            // .orderBy('timestamp', 'desc') // Requires index
            .get();

        let records = [];
        snapshot.forEach(doc => records.push(doc.data()));
        // Sort manually js side if no index
        return records.sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));
    }
};

module.exports = Attendance;
