# 📚 How to Add More Legal Knowledge to Your AI

Your Judiciary AI now has an enhanced knowledge base! Here's how to expand it further.

## Current Knowledge Base

✅ **IPC Sections:** 302, 300, 420, 376, 498A, 307, 304B, 506
✅ **CrPC Sections:** 154, 437, 438, 482
✅ **Constitution:** Articles 14, 21, 226
✅ **Procedures:** FIR filing, Bail process
✅ **Legal Maxims:** Common Latin phrases

## How to Add More Sections

### Step 1: Open `legal-database.js`

### Step 2: Add New IPC Section

Copy this template and fill in the details:

\`\`\`javascript
"YOUR_SECTION_NUMBER": {
  section: "YOUR_SECTION_NUMBER",
  title: "Title of the section",
  act: "Indian Penal Code, 1860",
  content: "Full text of the section...",
  explanation: "Detailed explanation in simple language...",
  punishment: "What is the punishment",
  cognizable: true/false,
  bailable: true/false,
  compoundable: true/false,
  keywords: ["keyword1", "keyword2", "keyword3"],
  relatedSections: ["related1", "related2"],
  landmarks: ["Famous Case 1", "Famous Case 2"]
},
\`\`\`

### Step 3: Add to the Right Category

- **IPC sections** → `ipc: { ... }`
- **CrPC sections** → `crpc: { ... }`
- **Constitution** → `constitution: { ... }`
- **Procedures** → `procedures: { ... }`

## Example: Adding Section 323 IPC

\`\`\`javascript
"323": {
  section: "323",
  title: "Punishment for voluntarily causing hurt",
  act: "Indian Penal Code, 1860",
  content: "Whoever, except in the case provided for by Section 334, voluntarily causes hurt shall be punished with imprisonment of either description for a term which may extend to one year, or with fine which may extend to one thousand rupees, or with both.",
  explanation: "This section deals with punishment for causing hurt intentionally. Hurt means any bodily pain, disease or infirmity.",
  punishment: "Imprisonment up to 1 year OR Fine up to ₹1,000 OR Both",
  cognizable: true,
  bailable: true,
  compoundable: true,
  keywords: ["hurt", "injury", "assault", "beating", "bodily harm"],
  relatedSections: ["319", "320", "321", "322", "324", "325"],
  essentialElements: [
    "Voluntary act",
    "Causing hurt",
    "Intention or knowledge"
  ]
}
\`\`\`

## Where to Find Legal Information

### Official Sources:
1. **Indian Kanoon** - https://indiankanoon.org
   - Free database of case laws and statutes
   
2. **Law Ministry** - https://lawmin.gov.in
   - Official acts and amendments

3. **Supreme Court** - https://main.sci.gov.in
   - Judgments and orders

4. **SCC Online** - https://www.scconline.com
   - Comprehensive legal database (paid)

### What to Include for Each Section:

1. **Section Number**
2. **Title** - Official title of the section
3. **Full Text** - Complete text from the act
4. **Simple Explanation** - Explain in easy language
5. **Punishment Details** - What happens if violated
6. **Keywords** - Words people might search for
7. **Related Sections** - Connected sections
8. **Landmark Cases** - Famous judgments (if any)
9. **Practical Examples** - Real-world scenarios

## Priority Sections to Add

### High Priority IPC Sections:
- 299: Culpable Homicide
- 304: Culpable Homicide not amounting to murder
- 306: Abetment of suicide
- 354: Assault/criminal force on woman
- 363: Kidnapping
- 379: Theft
- 406: Criminal breach of trust
- 504: Intentional insult
- 509: Word/gesture to insult modesty of woman

### Important CrPC Sections:
- 125: Maintenance to wife, children
- 156: Power of police to investigate
- 161: Examination of witnesses by police
- 167: Procedure for remand
- 197: Prosecution of public servants
- 313: Power to examine accused

### Constitutional Articles:
- 19: Freedom of speech
- 20: Protection in respect of conviction
- 22: Protection against arrest and detention
- 32: Remedies for fundamental rights
- 141: Law declared by Supreme Court
- 142: Enforcement of Supreme Court decrees

## Testing Your Changes

1. Save `legal-database.js`
2. Refresh your browser (Ctrl + F5)
3. Open Console (F12)
4. Check if database loaded: You should see "Legal Database loaded successfully!"
5. Test by asking: "What is Section [YOUR_NUMBER]?"

## Tips for Better Training

### 1. Use Clear Language
Don't just copy legal text. Explain in simple words that anyone can understand.

### 2. Add Real Examples
Include practical scenarios where the law applies.

### 3. Link Related Sections
Help users discover connected laws.

### 4. Include Recent Cases
Add landmark judgments for important sections.

### 5. Update Regularly
Laws change! Keep your database current with amendments.

## Advanced: Adding Custom Categories

You can add new categories like:

\`\`\`javascript
// Family Law
familyLaw: {
  "HMA_13": {
    title: "Hindu Marriage Act - Divorce",
    // ... details
  }
},

// Corporate Law
corporateLaw: {
  "Companies_Act_447": {
    title: "Punishment for fraud",
    // ... details
  }
}
\`\`\`

## Need Help?

The AI will automatically search through your database and provide answers based on:
- Section numbers
- Keywords
- Article numbers
- Procedure names

Just keep adding more legal knowledge, and your AI gets smarter! 🎓⚖️
