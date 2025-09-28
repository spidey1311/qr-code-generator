## 🧭 QR Code Generator
A simple QR Code Generator Web App built using HTML, CSS, JavaScript, and a Node.js + Express backend.This application allows users to input any URL and generate a downloadable QR code image instantly.

---

## 🚀 Features
✅ Generate QR codes from any URL
✅ Fast and lightweight interface
✅ Real-time QR code rendering
✅ Backend powered by Express and qr-image
✅ Cross-origin support enabled with CORS

---

## 🛠️ Tech Stack

Front-end:
  - HTML5
  - CSS3
  - JavaScript(ES6+)

Backend:
  - Node.js
  - Express.js
  - qr-image
  - cors

---

## 📦 Installation & Setup

1️⃣ Clone the repository
git clone https://github.com/your-username/qr-code-generator.git
cd qr-code-generator

2️⃣ Install backend dependencies
Navigate to your project folder and run:
npm install

3️⃣ Start the backend server
node server.js

Your backend should now be running on:

👉 http://localhost:5000

4️⃣ Open the frontend
You can simply open the index.html file in your browser.
Alternatively, you can use a local server (e.g. VSCode Live Server) for development.

---

## 🧠 How It Works
1. User enters a URL into the input field.
2. On clicking "Generate QR", a POST request is sent to http://localhost:5000/generate
3. The backend generates a QR code using the qr-image library.
4. The QR code image is returned as a PNG blob and displayed on the page.

---

## 📁 Project Structure
qr-code-generator/

├── index.html          # Frontend HTML

├── styles.css          # Styling

├── index.js            # Frontend JS logic

├── server.js           # Node.js backend server

├── package.json        # Dependencies and scripts

└── README.md           # Project documentation

---

## ⚙️ API Endpoint
POST /generate

Request Body:
{
  "url": "https://example.com"
}

Response:

-Returns a PNG image stream of the generated QR code.

## 🧩 Dependencies
Install using npm install :
  - express – Fast, minimalist web framework for Node.js
  - cors – Enable Cross-Origin Resource Sharing
  - qr-image – Generate QR code images from text/URLs

---

## 🧑‍💻 Author
Kanishka Jha

📧jhakanishka1@gmail.com

🌐linkedin.com/in/kanishka-jha
