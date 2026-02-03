const db = require('../firebase');

const Users = {
    async create(userData) {
        if (!db) throw new Error("Database not connected");
        // Use email as doc ID for uniqueness or let firestore generate one
        // Using email ensures uniqueness easily
        await db.collection('users').doc(userData.email).set({
            ...userData,
            createdAt: new Date().toISOString()
        });
        return { ...userData };
    },

    async findByEmail(email) {
        if (!db) throw new Error("Database not connected");
        const doc = await db.collection('users').doc(email).get();
        if (!doc.exists) return null;
        return { id: doc.id, ...doc.data() };
    }
};

module.exports = Users;
