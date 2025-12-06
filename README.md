# Voice-Enabled Task Tracker

A modern task management application inspired by Linear, featuring intelligent voice input that allows users to create tasks by speaking naturally. The application uses AI to parse spoken input and extract task details such as title, description, due date, priority, and status.

## 🎥 Demo Video

[Link to Demo Video - Upload to Loom or Google Drive]

## ✨ Features

### Core Task Management
- **Create Tasks**: Manual creation with comprehensive fields or voice-based creation
- **View Tasks**: Kanban board view with drag-and-drop and responsive list view
- **Update Tasks**: Edit any task field with intuitive modals
- **Delete Tasks**: Remove tasks with confirmation dialogs
- **Filter & Search**: Advanced filtering by status, priority, due date, and full-text search

### Voice Input (Key Differentiator)
- **Speech-to-Text**: Browser-based Web Speech API for voice recording
- **AI Parsing**: OpenAI GPT-powered intelligent extraction of:
  - Task title and description
  - Priority levels (Low, Medium, High, Urgent)
  - Due dates (relative: "tomorrow", "next Monday" / absolute: "15th January")
  - Status (defaults to "To Do")
- **Review Before Save**: Preview and edit all extracted fields before creating the task
- **Graceful Fallback**: Handles parsing errors with sensible defaults

### User Experience
- **Drag & Drop**: Move tasks between columns in Kanban view
- **Real-time Updates**: Instant UI updates after all operations
- **Responsive Design**: Works seamlessly on desktop browsers
- **Visual Feedback**: Priority badges, overdue indicators, and status colors
- **Toast Notifications**: Clear feedback for all user actions

## 🛠️ Tech Stack

### Frontend
- **Framework**: React 18 with Vite
- **Styling**: Tailwind CSS
- **State Management**: React Hooks (useState, useEffect)
- **Voice Input**: Web Speech API (browser native)
- **Drag & Drop**: react-beautiful-dnd
- **HTTP Client**: Axios
- **Icons**: Lucide React
- **Notifications**: react-hot-toast
- **Date Handling**: date-fns

### Backend
- **Framework**: Node.js with Express
- **Database**: MongoDB with Mongoose ODM
- **AI Service**: OpenAI GPT-3.5-turbo
- **Date Parsing**: chrono-node
- **CORS**: cors middleware
- **Environment**: dotenv

## 📋 Prerequisites

Before you begin, ensure you have the following installed:
- **Node.js**: v18.0.0 or higher
- **npm**: v9.0.0 or higher
- **MongoDB**: v6.0 or higher (running locally or MongoDB Atlas)
- **OpenAI API Key**: Required for AI parsing features
- **Browser**: Chrome or Edge (for Web Speech API support)

## 🚀 Project Setup

### 1. Clone the Repository

```bash
git clone <your-repo-url>
cd voice-task-tracker
```

### 2. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file in the `backend` directory:

```env
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb://localhost:27017/voice-task-tracker
OPENAI_API_KEY=your_openai_api_key_here
CORS_ORIGIN=http://localhost:5173
```

**Important**: Replace `your_openai_api_key_here` with your actual OpenAI API key from https://platform.openai.com/api-keys

### 3. Frontend Setup

```bash
cd ../frontend
npm install
```

Create a `.env` file in the `frontend` directory:

```env
VITE_API_URL=http://localhost:5000/api
```

### 4. Start MongoDB

Ensure MongoDB is running:

**Local MongoDB:**
```bash
mongod
```

**Or use MongoDB Atlas** and update `MONGODB_URI` in backend `.env`

### 5. Run the Application

Open two terminal windows:

**Terminal 1 - Backend:**
```bash
cd backend
npm run dev
```

Backend will run on http://localhost:5000

**Terminal 2 - Frontend:**
```bash
cd frontend
npm run dev
```

Frontend will run on http://localhost:5173

### 6. Access the Application

Open your browser and navigate to: http://localhost:5173

## 📖 API Documentation

### Base URL
```
http://localhost:5000/api
```

### Endpoints

#### 1. Get All Tasks
```http
GET /tasks
```

**Query Parameters:**
- `status` (optional): Filter by status ("To Do", "In Progress", "Done")
- `priority` (optional): Filter by priority ("Low", "Medium", "High", "Urgent")
- `search` (optional): Search in title and description
- `sortBy` (optional): Sort field (default: "createdAt")
- `order` (optional): Sort order "asc" or "desc" (default: "desc")

**Success Response (200):**
```json
{
  "success": true,
  "count": 5,
  "data": [
    {
      "_id": "657abc123...",
      "title": "Complete project documentation",
      "description": "Write comprehensive README",
      "status": "In Progress",
      "priority": "High",
      "dueDate": "2024-01-15T18:00:00.000Z",
      "voiceTranscript": null,
      "createdAt": "2024-01-10T10:00:00.000Z",
      "updatedAt": "2024-01-10T10:00:00.000Z"
    }
  ]
}
```

**Error Response (500):**
```json
{
  "success": false,
  "message": "Failed to fetch tasks",
  "error": "Error details"
}
```

#### 2. Get Task by ID
```http
GET /tasks/:id
```

**Success Response (200):**
```json
{
  "success": true,
  "data": { /* task object */ }
}
```

**Error Response (404):**
```json
{
  "success": false,
  "message": "Task not found"
}
```

#### 3. Create Task
```http
POST /tasks
```

**Request Body:**
```json
{
  "title": "Review pull request",
  "description": "Review authentication module PR",
  "status": "To Do",
  "priority": "High",
  "dueDate": "2024-01-15T18:00:00.000Z",
  "voiceTranscript": "Create a high priority task..."
}
```

**Success Response (201):**
```json
{
  "success": true,
  "message": "Task created successfully",
  "data": { /* created task object */ }
}
```

**Error Response (400):**
```json
{
  "success": false,
  "message": "Title is required"
}
```

#### 4. Update Task
```http
PUT /tasks/:id
```

**Request Body:**
```json
{
  "title": "Updated title",
  "status": "Done"
}
```

**Success Response (200):**
```json
{
  "success": true,
  "message": "Task updated successfully",
  "data": { /* updated task object */ }
}
```

#### 5. Delete Task
```http
DELETE /tasks/:id
```

**Success Response (200):**
```json
{
  "success": true,
  "message": "Task deleted successfully"
}
```

#### 6. Parse Voice Transcript (AI)
```http
POST /tasks/parse-voice
```

**Request Body:**
```json
{
  "transcript": "Create a high priority task to review the pull request by tomorrow evening"
}
```

**Success Response (200):**
```json
{
  "success": true,
  "transcript": "Create a high priority task...",
  "parsed": {
    "title": "Review the pull request",
    "description": "",
    "priority": "High",
    "status": "To Do",
    "dueDate": "2024-01-11T18:00:00.000Z"
  },
  "aiSuccess": true
}
```

#### 7. Get Task Statistics
```http
GET /tasks/stats
```

**Success Response (200):**
```json
{
  "success": true,
  "data": {
    "total": 15,
    "byStatus": {
      "To Do": 5,
      "In Progress": 3,
      "Done": 7
    },
    "byPriority": {
      "Low": 4,
      "Medium": 6,
      "High": 3,
      "Urgent": 2
    }
  }
}
```

## 🎯 Key Design Decisions & Assumptions

### Architecture Decisions

1. **Monorepo Structure**: Separate `frontend` and `backend` folders for clear separation of concerns
2. **Component-Based UI**: Reusable UI components (Button, Modal, Input) for consistency
3. **RESTful API**: Standard REST endpoints for predictable and scalable API design
4. **Stateless Backend**: No sessions or authentication for simplified single-user experience

### Technology Choices

1. **MongoDB**: Flexible schema for task data, easy to extend with new fields
2. **Web Speech API**: Free, browser-native solution, no external API costs for speech-to-text
3. **OpenAI GPT**: Excellent natural language understanding for parsing complex voice inputs
4. **Tailwind CSS**: Rapid UI development with utility classes and consistent design
5. **react-beautiful-dnd**: Smooth drag-and-drop with great mobile support

### AI Parsing Strategy

1. **Two-Step Parsing**:
   - Primary: OpenAI GPT for intelligent extraction
   - Fallback: chrono-node for date parsing if GPT fails

2. **Prompt Engineering**: Detailed system prompt with examples for consistent extraction

3. **Graceful Degradation**: If AI fails, transcript becomes title with default values

### Assumptions

1. **Single User**: No authentication or multi-user support required
2. **Browser Compatibility**: Users will use Chrome or Edge for voice features
3. **English Language**: Voice recognition and AI parsing optimized for English
4. **Internet Connection**: Required for OpenAI API calls
5. **Task Lifecycle**: Simple three-stage workflow (To Do → In Progress → Done)
6. **Date Formats**: AI handles both relative ("tomorrow") and absolute ("Jan 15") dates

## 🤖 AI Tools Usage

### Tools Used During Development

1. **Claude Code (Anthropic)**
   - **Used For**: Complete application architecture and implementation
   - **Key Contributions**:
     - Designed entire project structure
     - Generated all backend and frontend code
     - Created comprehensive API with error handling
     - Built reusable React components
     - Implemented voice recording and AI parsing features

2. **GitHub Copilot** (Potential Use)
   - **Use Case**: Auto-completion for boilerplate code
   - **Helpful For**: Import statements, common patterns, PropTypes

3. **ChatGPT** (Potential Use)
   - **Use Case**: Debugging specific issues
   - **Helpful For**: Understanding error messages, API documentation

### Notable Prompts & Approaches

1. **Voice Input Feature**:
   - Prompt: "Create a custom React hook for Web Speech API with error handling"
   - Result: Robust `useVoiceRecording` hook with browser compatibility checks

2. **AI Parsing**:
   - Prompt: "Design a system prompt for OpenAI to extract structured task data from natural language"
   - Result: Detailed prompt with priority keywords and date format handling

3. **UI Components**:
   - Prompt: "Create reusable Tailwind CSS components following best practices"
   - Result: Consistent component library with proper prop handling

### What I Learned

1. **Web Speech API**: Browser-native speech recognition capabilities and limitations
2. **AI Prompt Engineering**: Importance of detailed system prompts for consistent results
3. **Error Handling**: Need for fallback strategies when AI services fail
4. **UX for Voice**: Importance of visual feedback during recording and parsing
5. **Drag & Drop**: react-beautiful-dnd integration with React state management

### Changes Made Due to AI Assistance

1. **Improved Error Handling**: AI suggested comprehensive try-catch blocks and user feedback
2. **Better Component Structure**: Separated concerns between containers and presentational components
3. **Optimized API Design**: RESTful patterns with proper HTTP status codes
4. **Enhanced Voice UX**: Added transcript preview and editing before task creation

## 🐛 Known Limitations

1. **Voice Input**: Only works in Chrome and Edge browsers
2. **AI Parsing**: Requires active internet connection and OpenAI API credits
3. **Date Parsing**: Complex date expressions might not always parse correctly
4. **No Authentication**: Single-user application without user accounts
5. **No Offline Support**: Requires backend connection for all operations
6. **No Real-time Sync**: Changes not reflected across multiple browser tabs

## 🔮 Future Enhancements

- [ ] User authentication and multi-user support
- [ ] Task assignments and collaboration features
- [ ] Comments and attachments on tasks
- [ ] Email notifications for due dates
- [ ] Mobile app (React Native)
- [ ] Offline support with service workers
- [ ] WebSocket for real-time updates
- [ ] Task templates and recurring tasks
- [ ] Export tasks to CSV/JSON
- [ ] Dark mode theme

## 📝 License

This project is created for educational purposes as part of an SDE assignment.

## 🤝 Contributing

This is an assignment project. Please refer to the demo video and documentation for evaluation.

## 📧 Contact

For questions or feedback, please contact [Your Email/Name]

---

**Built with ❤️ using React, Node.js, MongoDB, and OpenAI GPT**
