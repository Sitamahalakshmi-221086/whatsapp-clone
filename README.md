# WhatsApp Clone

WhatsApp Clone is a full-stack chat interface prototype built with React on the frontend and Node.js, Express, and MongoDB on the backend. It currently provides a WhatsApp-inspired layout, static chat-list data, and persisted text messages for selected chats.

> This repository is a prototype, not a complete WhatsApp replacement. Authentication, real-time messaging, multi-user messaging, and actual image uploads are not implemented.

## Project Overview

The frontend displays a chat sidebar and a message window. It retrieves chat data and messages from a local REST API, then sends new text messages to the backend for storage in MongoDB.

The backend exposes chat and message endpoints. Chat records are served from a static array, while messages are stored through Mongoose.

## Architecture

| Layer | Implementation | Responsibility |
| --- | --- | --- |
| Frontend | React, React Router DOM, Vite | Renders the sidebar and chat window, fetches API data, and sends text messages |
| Backend | Node.js, Express | Provides REST endpoints and CORS-enabled JSON responses |
| Database | MongoDB with Mongoose | Stores message documents and queries messages by chat ID |

### Data Flow

1. The frontend requests `GET /api/chats`.
2. The backend returns the static chat array from `backend/chats.js`.
3. When a chat is selected, the frontend requests `GET /api/messages/:chatId`.
4. The backend queries MongoDB for messages with that `chatId` and sorts them by creation time.
5. When the user sends text, the frontend sends `POST /api/messages`.
6. The backend validates the request, creates a Mongoose document with sender `Me` and status `sent`, and returns the saved document.
7. The frontend appends the returned document to the current message list.

The frontend currently calls `http://localhost:5050` directly. The backend's default port is `5050`.

## Implemented Features

- WhatsApp-inspired two-panel layout
- Chat sidebar with profile initials, preview text, time, and unread count
- Client-side chat search
- Chat selection and per-chat message loading
- Text message sending through a REST API
- MongoDB persistence for messages
- Messages sorted by creation time
- Sent, delivered, and read status display
- Emoji picker
- Enter-to-send behavior
- Local image preview when a file is selected
- Responsive layout for narrower screens
- Backend validation for message input and status updates

### Current Limitations

- Chat data is static and is not stored in MongoDB.
- The frontend does not call the status-update endpoint.
- The file input only creates a browser-side image preview. It does not upload or send an image.
- No authentication or user accounts are implemented.
- No Socket.IO or other real-time transport is implemented.
- Messages are not pushed to other users or browser sessions.
- The application does not implement multi-user chat behavior.

## Technologies Used

| Technology | Purpose |
| --- | --- |
| React.js | Component-based frontend UI |
| React Router DOM | Provides the browser router wrapper |
| JavaScript (JSX) | Frontend application logic and components |
| Vite | Frontend development server and production build |
| Node.js | Backend runtime |
| Express.js | REST API server and routing |
| MongoDB | Message database |
| Mongoose | MongoDB schema and document operations |
| REST APIs | Communication between frontend and backend |
| CSS3 | Layout, chat bubbles, sidebar, input, and responsive styles |

## Project Folder Structure

```text
whatsapp-clone/
├── index.html
├── package.json
├── vite.config.js
├── eslint.config.js
├── src/
│   ├── App.jsx                 # Application state and API fetches
│   ├── App.css                 # Main application layout
│   ├── main.jsx                # React entry point
│   ├── index.css               # Global layout styles
│   ├── components/
│   │   ├── Sidebar.jsx         # Chat search and list
│   │   ├── Sidebar.css
│   │   ├── ChatItem.jsx        # Individual chat item
│   │   ├── ChatWindow.jsx      # Message list, sending, emoji, and file preview
│   │   └── ChatWindow.css
│   ├── data/
│   │   ├── chats.js            # Sample frontend chat data; not used by App
│   │   └── messages.js         # Sample frontend message data; not used by App
│   └── public/
│       ├── favicon.svg
│       └── icons.svg
└── backend/
    ├── package.json
    ├── server.js               # Express setup and server startup
    ├── chats.js                # Static chat array returned by the API
    ├── Controllers/
    │   └── messageController.js
    ├── Routes/
    │   └── messageRoutes.js
    ├── config/
    │   └── db.js               # MongoDB connection
    └── models/
        └── Message.js           # Mongoose message schema
```

## Installation

### Prerequisites

- Node.js and npm
- A running MongoDB instance

### Frontend Setup

From the repository root:

```bash
npm install
```

Start the Vite development server:

```bash
npm run dev
```

Vite normally serves the frontend at `http://localhost:5173`.

### Backend Setup

From the repository root:

```bash
cd backend
npm install
```

Start the Express server:

```bash
npm start
```

The backend starts on `http://localhost:5050` by default.

## MongoDB Configuration

The backend connects to MongoDB through `backend/config/db.js`.

- If `MONGODB_URI` is set, that URI is used.
- Otherwise, the backend uses `mongodb://127.0.0.1:27017/whatsapp_messenger`.

The backend does not load a `.env` file because it does not include a dotenv package. Set environment variables in the current shell before starting the server.

### Environment Variables

| Variable | Required | Default | Purpose |
| --- | --- | --- | --- |
| `MONGODB_URI` | No | `mongodb://127.0.0.1:27017/whatsapp_messenger` | MongoDB connection URI |
| `PORT` | No | `5050` | Express server port |

PowerShell example:

```powershell
$env:MONGODB_URI = "mongodb://127.0.0.1:27017/whatsapp_messenger"
$env:PORT = "5050"
npm start
```

Do not commit real database credentials or other secrets to the repository.

## API Endpoints

The backend uses `/api` as its route prefix.

| Method | Endpoint | Request body | Response |
| --- | --- | --- | --- |
| `GET` | `/api/chats` | None | Static chat array |
| `GET` | `/api/messages/:chatId` | None | Messages for the chat, sorted by `createdAt` ascending |
| `POST` | `/api/messages` | `{ "chatId": 1, "text": "Hello" }` | Newly created message with `201` status |
| `PATCH` | `/api/messages/:id/status` | `{ "status": "read" }` | Updated message |

### Endpoint Details

`POST /api/messages` requires:

- An integer `chatId`
- A non-empty string `text`

The controller sets `sender` to `"Me"` and `status` to `"sent"`.

`PATCH /api/messages/:id/status` accepts only:

- `sent`
- `delivered`
- `read`

The frontend currently uses the `GET` and `POST` endpoints. It does not call the status-update endpoint.

## How to Run the Complete Application

1. Start MongoDB locally or provide a valid `MONGODB_URI`.
2. Open a terminal in `backend/`, install dependencies, and run `npm start`.
3. Confirm the backend logs `MongoDB connected` and `Server is running on port 5050`.
4. Open another terminal in the repository root.
5. Run `npm install` if dependencies are not installed, then run `npm run dev`.
6. Open the Vite URL shown in the terminal.
7. Select a chat and send a text message.

The frontend's API URL is hardcoded to `http://localhost:5050`. If the backend port changes, update the frontend fetch URLs accordingly.

## Screenshots

Add screenshots of the application here when available.

```markdown
![WhatsApp Clone desktop view](screenshots/whatsapp-clone-desktop.png)
![WhatsApp Clone mobile view](screenshots/whatsapp-clone-mobile.png)
```

## Future Improvements

- Add authentication and user accounts
- Add real-time message delivery with a transport such as Socket.IO
- Add multi-user and cross-session messaging
- Store chat records and users in MongoDB
- Add actual image upload and storage
- Add a configurable frontend API base URL
- Call and test message status transitions
- Add automated frontend and backend tests
- Add robust API error and loading states
- Add a repository-level license

## License

No repository-level license file is present.
