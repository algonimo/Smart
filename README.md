# Smart Attendance Management System Using QR Code (AntiGravity Application)

## Project Overview
The AntiGravity Smart Attendance System is a web-based application designed to automate and secure the attendance process in educational institutions using QR Code technology. Developed with Node.js, Express, and modern web technologies.

## Technology Stack
- **Frontend**: HTML5, CSS3, Bootstrap 5, JavaScript (ES6)
- **Backend**: Node.js, Express.js
- **Database**: MongoDB (Mongoose)
- **Tools**: QRCode, html5-qrcode

## Features
### Admin Module
- Admin Login
- Generate Time-based QR Codes for Classes
- View Real-time Attendance Reports

### Student Module
- Student Registration/Login
- Scan QR Code via Camera
- View Personal Attendance History

## Installation

1. **Prerequisites**: Ensure Node.js and MongoDB are installed.
2. **Setup**:
   ```bash
   cd AntiGravity
   npm install
   ```
3. **Environment**:
   Create a `.env` file (optional, defaults provided):
   ```
   PORT=3000
   MONGO_URI=mongodb://localhost:27017/antigravity_attendance
   ```
4. **Run**:
   ```bash
   npm start
   ```
5. **Access**:
   Open `http://localhost:3000` in your browser.

## Project Structure
- `public/`: Static assets (CSS, JS)
- `views/`: HTML pages
- `routes/`: API routes
- `models/`: Database schemas
- `server.js`: Main application entry point

## License
AntiGravity Systems
