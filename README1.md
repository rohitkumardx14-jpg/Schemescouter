# Schemescouter

Schemescouter is an AI-powered platform that helps citizens discover government schemes based on their profile, interests, and eligibility. The platform provides personalized recommendations, scheme search, authentication, and saved schemes functionality.

## Features

- User Registration & Login
- JWT Authentication
- Government Scheme Search
- AI-Powered Scheme Recommendations
- Save Favorite Schemes
- Personalized User Experience
- Responsive UI
- Automatic Scheme Updates
- MongoDB Database Integration

## Tech Stack

### Frontend
- React.js
- Vite
- React Router
- Axios
- Tailwind CSS
- Framer Motion

### Backend
- Node.js
- Express.js
- JWT Authentication
- Mongoose

### Database
- MongoDB

### AI Integration
- Google Gemini AI

## Project Structure

```
Schemescouter
│
├── frontend
│   ├── src
│   ├── public
│   └── package.json
│
├── backend
│   ├── controllers
│   ├── routes
│   ├── models
│   ├── services
│   ├── middleware
│   └── package.json
│
└── README.md
```

## Installation

### Clone Repository

```bash
git clone https://github.com/yourusername/Schemescouter.git
```

### Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

### Backend Setup

```bash
cd backend
npm install
npm start
```

### Environment Variables

Create a `.env` file inside backend folder:

```env
PORT=5000
MONGO_URI=your_mongodb_connection
JWT_SECRET=your_secret_key
GEMINI_API_KEY=your_gemini_api_key
```

## Screenshots

Add project screenshots here.

## Future Enhancements

- Mobile Application
- Multilingual Support
- Aadhaar Verification
- SMS Notifications
- Advanced AI Eligibility Matching

## Contributors

Rohit Kumar

## License

MIT License
