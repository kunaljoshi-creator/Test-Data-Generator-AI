# AI Test Case Generator 🧪

A production-grade tool for generating realistic, schema-compliant test data using Google Gemini.

![Project Preview](https://placehold.co/1200x600/1e293b/ffffff?text=AI+Test+Data+Generator)

## 🚀 Features
- **Smart Generation**: Uses a "Master Prompt" to generate valid JSON data.
- **5 Test Modes**: Valid, Invalid, Boundary, Security, Stress.
- **Auto-Repair**: Automatically fixes broken JSON output from the LLM.
- **Premium UI**: Built with React, Tailwind CSS, and Framer Motion.

## 🛠️ Setup

### Backend
1. Navigate to `backend/`:
   ```bash
   cd backend
   ```
2. Run the setup script to create a virtual environment and install dependencies:
   ```bash
   ./setup_env.sh
   source venv/bin/activate
   ```
3. Create a `.env` file with your Gemini API key:
   ```env
   GEMINI_API_KEY=your_api_key_here
   ```
4. Run the server:
   ```bash
   python run.py
   ```

### Project Structure
```
backend/
├── app/
│   ├── api/          # Route handlers
│   ├── core/         # Config & Settings
│   ├── services/     # Business Logic (Gemini)
│   └── schemas/      # Pydantic Models
├── run.py            # Entry point
└── setup_env.sh      # Setup script
```

### Frontend
1. Navigate to `frontend/`:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```

## 📚 Documentation
- [Assignment Brief](ASSIGNMENT_BRIEF.md)
- [Evaluation Rubric](EVALUATION_RUBRIC.md)

## 📄 License
MIT
