# 🚀 GrowEasy AI CSV Importer

An AI-powered CSV Importer that intelligently extracts CRM lead information from CSV files with different structures and column names using **Google Gemini AI**.

## ✨ Features

- 📁 Drag & Drop CSV Upload
- 📄 CSV Preview
- 🤖 AI-powered CRM Field Extraction
- 🔄 Batch Processing
- 🔁 Retry Mechanism for AI Requests
- 📊 Import Statistics
- 📋 Responsive Result Table
- ⚡ Modern Next.js Frontend
- 🔒 TypeScript Backend
- 📱 Responsive UI

---

## 📸 Workflow

```
Upload CSV
      │
      ▼
CSV Preview
      │
      ▼
Confirm Import
      │
      ▼
Gemini AI Processing
      │
      ▼
CRM Record Extraction
      │
      ▼
Result Table
```

---

# 🛠 Tech Stack

### Frontend

- Next.js
- React
- TypeScript
- Tailwind CSS
- Axios

### Backend

- Node.js
- Express.js
- TypeScript
- Multer
- CSV Parser

### AI

- Google Gemini 2.5 Flash
- @google/genai SDK

---

# 📂 Project Structure

```
groweasy-ai-importer/
│
├── frontend/
│   ├── app/
│   ├── components/
│   ├── lib/
│   └── public/
│
├── backend/
│   ├── src/
│   │   ├── controllers/
│   │   ├── routes/
│   │   ├── services/
│   │   ├── middleware/
│   │   ├── utils/
│   │   ├── uploads/
│   │   ├── app.ts
│   │   └── server.ts
│   │
│   ├── package.json
│   └── .env
│
└── README.md
```

---

# 🤖 AI Features

The AI can intelligently identify fields from different CSV formats.

Examples:

| CSV Column | CRM Field |
|------------|-----------|
| Customer Name | name |
| Full Name | name |
| Mail ID | email |
| Email Address | email |
| Mobile Number | mobile_without_country_code |
| Contact Number | mobile_without_country_code |
| Company | company |
| Builder | company |
| Town | city |
| Province | state |
| Nation | country |

---

# 📌 Supported CRM Fields

- created_at
- name
- email
- country_code
- mobile_without_country_code
- company
- city
- state
- country
- lead_owner
- crm_status
- crm_note
- data_source
- possession_time
- description

---

# ⚙️ Installation

## Clone Repository

```bash
git clone <repository-url>
cd groweasy-ai-importer
```

---

## Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file:

```env
PORT=5000
GEMINI_API_KEY=YOUR_GEMINI_API_KEY
```

Start backend:

```bash
npm run dev
```

---

## Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

Frontend:

```
http://localhost:3000
```

Backend:

```
http://localhost:5000
```

---

# 📡 API Endpoints

## Upload CSV

```
POST /api/upload
```

Returns:

```json
{
  "preview": [],
  "rows": []
}
```

---

## AI Import

```
POST /api/import
```

Returns:

```json
{
  "records": []
}
```

---

# 📊 Assignment Features Completed

- ✅ Upload CSV
- ✅ CSV Preview
- ✅ Confirm Import
- ✅ Gemini AI Integration
- ✅ Intelligent Field Mapping
- ✅ Batch Processing
- ✅ Retry Mechanism
- ✅ Responsive Tables
- ✅ Import Statistics
- ✅ Clean Architecture

---

# 🚀 Future Improvements

- Authentication
- Database Storage
- Export CRM Records
- AI Streaming Responses
- Virtualized Tables
- Unit Tests
- Docker Support

---

# 👨‍💻 Author

**Gaurav Kumar**

B.Tech Computer Science Engineering (2026)

GitHub: https://github.com/GauravKumarSaini


---

# 🙏 Thank You

This project was developed as part of the **GrowEasy Software Developer Internship Assignment**.