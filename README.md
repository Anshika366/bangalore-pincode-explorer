# 📍 BLR Postal — Bengaluru Pincode Explorer

A full-stack web application designed for fast, accurate reverse lookups and exploratory searches of postal index numbers (PIN codes), delivery zones, post offices, and administrative divisions across **Bengaluru Urban**.

---

## ✨ Features

- **Live Debounced Search**: Instant reverse lookup by 6-digit postal code (e.g., `560034`) or locality name (e.g., `Indiranagar`).
- **Real-Time Postal API Integration**: Connects to the official India Post directory service with automated fallback and Bengaluru region filtering.
- **Modern 2026 SaaS Interface**: Clean, light-mode UI featuring keyboard shortcuts (`/` to focus, `ESC` to clear), skeleton loading shimmers, and one-click PIN code clipboard copy.
- **Smart Quick Jump Tags**: Instant access to primary commercial hubs and tech corridors (Koramangala, Whitefield, HSR Layout, Electronic City, Jayanagar, etc.).
- **Direct Maps Deep Linking**: One-click Google Maps location viewer for pinpointing delivery post office stations.

---

## 🛠️ Tech Stack

- **Frontend**: React 18, Vite, Modern Responsive CSS Grid & Flexbox
- **Backend**: Node.js, Express.js, Axios, CORS
- **Data Source**: India Postal PIN Directory API (`api.postalpincode.in`)

---

## 📁 Project Structure

```text
bangalore-pincode-explorer/
├── backend/
│   ├── server.js          # Express API server with Bengaluru district filter
│   └── package.json
└── frontend/
    ├── src/
    │   ├── App.jsx        # Core search interface & interactive cards
    │   ├── App.css        # Enterprise-grade CSS design system
    │   └── main.jsx
    ├── index.html
    └── package.json
🚀 Quick Start Guide1. PrerequisitesNode.js (v16.x or higher)Git2. Backend SetupBash# Navigate to backend folder
cd backend

# Install dependencies
npm install

# Start the Express server (runs on Port 5001)
node server.js
3. Frontend SetupBash# Open a second terminal and navigate to frontend folder
cd frontend

# Install dependencies
npm install

# Start Vite development server
npm run dev
Open your browser and navigate to http://localhost:5173.🔌 API ReferenceGet Pincodes / Post OfficesHTTPGET http://localhost:5001/api/pincodes?q={pincode_or_area}
Query Parameters:ParameterTypeDescriptionExampleqstring6-digit PIN code or Bangalore locality name560001 or KoramangalaExample Response:JSON{
  "success": true,
  "count": 1,
  "data": [
    {
      "pincode": "560038",
      "area": "Indiranagar (Bangalore)",
      "branchType": "Sub Post Office",
      "deliveryStatus": "Delivery",
      "district": "Bangalore",
      "division": "Bangalore East",
      "circle": "Karnataka",
      "state": "Karnataka"
    }
  ]
}
👩‍💻 AuthorGitHub: @Anshika366
