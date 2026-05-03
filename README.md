# Descent-Chat

Descent-Chat is a real-time chat application with integrated profanity and offensive language filtering. It uses a modern tech stack consisting of a React frontend, a Node.js/Express backend for real-time messaging using Socket.IO, and a Python Flask API powered by Machine Learning to evaluate and censor offensive messages.

## Features

- **Real-Time Messaging**: Built with Socket.IO for seamless and instant communication.
- **Offensive Language Filtering**: A dedicated Python ML API evaluates and censors offensive content in real-time.
- **User Authentication**: Secure JWT-based authentication with password hashing (`bcryptjs`).
- **Responsive UI**: Built with React and designed to be user-friendly with emoji support.

## Tech Stack

- **Frontend**: React.js, Socket.IO Client, Axios, React Router, Emoji Picker
- **Backend (Main Server)**: Node.js, Express.js, Socket.IO, JWT, Nodemailer
- **Profanity Filter API**: Python, Flask, Custom ML Model (`model.pkl`)

## Project Structure

- `/client` - React frontend application.
- `/server` - Node.js Express backend (handles chat, authentication, and communication).
- `/Api` - Python Flask server (evaluates text for profanity using ML).

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) and npm
- [Python 3.x](https://www.python.org/)

### Installation & Setup

1. **Clone the repository:**
   ```bash
   git clone <repo-url>
   cd Descent-Chat
   ```

2. **Setup the Python API (Profanity Filter):**
   ```bash
   cd Api
   pip install -r requirement.txt
   python api.py
   ```
   *The API will start running on port 5000 (default).*

3. **Setup the Node.js Server:**
   ```bash
   cd server
   npm install
   npm start
   ```
   *The main backend server will start.*

4. **Setup the React Client:**
   ```bash
   cd client
   npm install
   npm start
   ```
   *The React app will open in your browser.*

## License

ISC
