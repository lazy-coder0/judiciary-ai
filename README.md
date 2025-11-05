# ⚖️ Judiciary AI - Legal Intelligence System

An AI-powered legal assistant system with comprehensive knowledge of Indian laws, case analysis, and legal precedents.

## 🌟 Features

### 1. **AI Legal Assistant**
- Chat with AI about Indian laws
- Ask questions about IPC, CrPC, Constitution
- Get instant legal information
- Powered by advanced AI (OpenAI GPT-4 or Google Gemini)

### 2. **Case Analyzer**
- Analyze criminal and civil cases
- Get relevant IPC sections
- Find applicable laws
- Receive legal recommendations

### 3. **Law Database**
- Search through Indian Penal Code
- Browse Criminal Procedure Code
- Access Constitutional articles
- Civil law references

### 4. **Legal Precedents**
- Search landmark Supreme Court judgments
- Find High Court rulings
- Filter by court and year
- Get case summaries

## 🚀 Quick Start

### 1. Open the Project
Simply open `index.html` in your web browser.

### 2. Start Using
The system works immediately with built-in legal knowledge for common questions:
- Section 302 IPC
- Section 420 IPC
- Bail procedures
- FIR filing
- Dowry laws
- Right to Privacy

### 3. Add AI API (Optional - for Advanced Features)

For full AI capabilities, you need to add an API key:

#### Option A: Google Gemini (FREE)

1. Go to https://makersuite.google.com/app/apikey
2. Create a new API key
3. Open `JS/config.js`
4. Add your key:
```javascript
AI_API_KEY: 'YOUR_GEMINI_API_KEY_HERE',
AI_PROVIDER: 'gemini'
```

#### Option B: OpenAI GPT-4 (PAID)

1. Go to https://platform.openai.com/api-keys
2. Create a new API key
3. Open `JS/config.js`
4. Add your key:
```javascript
AI_API_KEY: 'YOUR_OPENAI_API_KEY_HERE',
AI_PROVIDER: 'openai'
```

## 📖 Built-in Legal Knowledge

### Indian Penal Code (IPC)
- Section 302: Murder
- Section 420: Cheating
- Section 376: Rape
- Section 498A: Cruelty
- And more...

### Procedures
- FIR filing process
- Bail procedures (Regular, Interim, Anticipatory)
- Court procedures
- Rights of accused

### Constitutional Law
- Fundamental Rights
- Right to Privacy
- Right to Equality
- Articles and amendments

### Special Acts
- Dowry Prohibition Act
- IT Act, 2000
- Evidence Act
- And more...

## 💡 Usage Examples

### Ask the AI:
- "What is Section 302 IPC?"
- "Explain bail procedure in India"
- "What is the Right to Privacy?"
- "How to file an FIR?"
- "What is dowry law?"

### Analyze a Case:
1. Go to "Case Analyzer"
2. Select case type (Criminal/Civil/etc.)
3. Describe the case
4. Get relevant laws and recommendations

### Search Laws:
1. Go to "Law Database"
2. Search for specific sections or topics
3. Browse by category (IPC, CrPC, Constitution)

### Find Precedents:
1. Go to "Precedents"
2. Search by case name or topic
3. Filter by court and year

## 🛠️ Technology Stack

- **Frontend:** HTML5, CSS3, JavaScript
- **AI Integration:** Google Gemini / OpenAI GPT-4
- **Legal Database:** Built-in Indian law knowledge
- **UI/UX:** Modern, responsive design

## 📁 Project Structure

```
Judiciary Information System/
│
├── index.html          # Main HTML file
├── CSS/
│   └── style.css       # Styling
├── JS/
│   ├── config.js       # AI API configuration
│   └── app.js          # Main JavaScript logic
└── README.md           # This file
```

## 🔒 Privacy & Security

- All queries are processed securely
- No user data is stored
- API keys are kept in config file (never commit to public repos)
- Legal information is for educational purposes only

## ⚠️ Disclaimer

**This AI system provides legal information for educational and research purposes only.**

- This is NOT a substitute for professional legal advice
- Always consult a qualified lawyer for legal matters
- Laws and procedures may change over time
- Verify all information with official legal sources

## 🎯 Future Enhancements

- [ ] PDF document analysis
- [ ] Voice-based queries
- [ ] Multi-language support (Hindi, regional languages)
- [ ] Offline mode with local AI models
- [ ] Integration with legal databases
- [ ] Case management system
- [ ] Legal document templates

## 📧 Support

For questions or issues, please refer to the documentation or consult legal professionals.

## 📜 License

This project is for educational purposes. Use responsibly and ethically.

---

**Made with ⚖️ for Justice and Legal Education**
