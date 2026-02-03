import { auth, db, signInWithEmailAndPassword, createUserWithEmailAndPassword, setDoc, doc, getDoc } from './firebase-init.js';

// Alert Helper
const alertPlaceholder = document.getElementById('alertPlaceholder');
const showAlert = (message, type) => {
    if (!alertPlaceholder) return;
    alertPlaceholder.innerHTML = [
        `<div class="alert alert-${type} alert-dismissible fade show" role="alert">`,
        `   <div>${message}</div>`,
        '   <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>',
        '</div>'
    ].join('');
};

// Login Logic
const loginForm = document.getElementById('loginForm');
if (loginForm) {
    loginForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const email = document.getElementById('loginEmail').value;
        const password = document.getElementById('loginPassword').value;

        try {
            const userCredential = await signInWithEmailAndPassword(auth, email, password);
            // Fetch user role
            const userDoc = await getDoc(doc(db, "users", email));
            if (userDoc.exists()) {
                const userData = userDoc.data();
                localStorage.setItem('user', JSON.stringify(userData));
                if (userData.role === 'admin') window.location.href = '/admin';
                else window.location.href = '/student';
            } else {
                showAlert('User data not found.', 'danger');
            }
        } catch (error) {
            showAlert(error.message, 'danger');
        }
    });
}

// Register Logic
const registerForm = document.getElementById('registerForm');
if (registerForm) {
    registerForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const name = document.getElementById('regName').value;
        const email = document.getElementById('regEmail').value;
        const password = document.getElementById('regPassword').value;
        const role = document.getElementById('regRole').value;
        const studentId = document.getElementById('regStudentId').value;

        if (role === 'student' && !studentId) {
            showAlert('Student ID is required.', 'warning');
            return;
        }

        const saveUserToDb = async () => {
            await setDoc(doc(db, "users", email), {
                name,
                email,
                role,
                studentId: studentId || null,
                createdAt: new Date().toISOString()
            });
        };

        try {
            // Try to create new user
            await createUserWithEmailAndPassword(auth, email, password);
            await saveUserToDb();
            showAlert('Registration successful! Please login.', 'success');

        } catch (error) {
            if (error.code === 'auth/email-already-in-use') {
                // Handle "Zombie" account (Auth exists, DB might be missing)
                try {
                    // Try to sign in to prove ownership
                    await signInWithEmailAndPassword(auth, email, password);
                    // If successful, force update/create the DB record
                    await saveUserToDb();
                    showAlert('Account recovered and registered! Please login.', 'success');
                } catch (loginErr) {
                    showAlert('Email already pending or used. Try a different email.', 'danger');
                }
            } else {
                showAlert(error.message, 'danger');
            }
        }
    });
}
