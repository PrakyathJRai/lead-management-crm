# Lead Management CRM

A full-stack Lead Management CRM application built using React, Node.js, Express, and MongoDB.

## Features

- Add New Leads
- View All Leads
- Edit Lead Details
- Delete Leads
- Search Leads
- Update Lead Status
- Lead Statistics Dashboard
- Status Filtering
- Created Date Tracking
- Responsive User Interface

## Tech Stack

### Frontend
- React.js
- Axios
- Tailwind CSS
- Lucide React Icons

### Backend
- Node.js
- Express.js

### Database
- MongoDB Atlas
- Mongoose

## Project Structure

```text
lead-management-crm/
│
├── client/
│   ├── src/
│   │   ├── components/
│   │   │   ├── LeadForm.jsx
│   │   │   └── LeadList.jsx
│   │   │
│   │   ├── services/
│   │   │   └── api.js
│   │   │
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   │
│   ├── package.json
│   └── vite.config.js
│
├── server/
│   ├── controllers/
│   │   └── leadController.js
│   │
│   ├── models/
│   │   └── Lead.js
│   │
│   ├── routes/
│   │   └── leadRoutes.js
│   │
│   ├── .env
│   ├── server.js
│   └── package.json
│
├── .gitignore
└── README.md
```

## Required Fields

- Name
- Email
- Phone Number
- Company Name
- Lead Status
- Notes
- Created Date

## API Endpoints

### Create Lead

```http
POST /api/leads
```

### Get All Leads

```http
GET /api/leads
```

### Search Leads

```http
GET /api/leads/search?q=keyword
```

### Update Lead

```http
PUT /api/leads/:id
```

### Delete Lead

```http
DELETE /api/leads/:id
```

## Installation

### Clone Repository

```bash
git clone <repository-url>
```

### Backend Setup

```bash
cd server
npm install
npm start
```

### Frontend Setup

```bash
cd client
npm install
npm run dev
```

## Environment Variables

Create a `.env` file inside the server folder:

```env
MONGO_URI=your_mongodb_connection_string
PORT=5000
```

## Future Improvements

- Pagination
- Advanced Filters
- User Authentication
- Export Leads to CSV
- Email Integration

## Author

Prakyath J Rai

Computer Science Engineering Student

Vivekananda College of Engineering and Technology

GitHub: https://github.com/PrakyathJRai
