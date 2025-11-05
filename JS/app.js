(function() {
  'use strict';

  // ===== AUTHENTICATION CHECK =====
  function checkAuthentication() {
    const session = localStorage.getItem('judiciary_session') || sessionStorage.getItem('judiciary_session');
    
    if (!session) {
      window.location.href = 'login.html';
      return null;
    }

    try {
      const sessionData = JSON.parse(session);
      return sessionData;
    } catch (e) {
      window.location.href = 'login.html';
      return null;
    }
  }

  const currentUser = checkAuthentication();
  if (!currentUser) return;

  // Display user name in header
  document.getElementById('user-name-display').textContent = currentUser.name;

  // Logout functionality
  document.getElementById('logout-btn').addEventListener('click', () => {
    if (confirm('Are you sure you want to logout?')) {
      localStorage.removeItem('judiciary_session');
      sessionStorage.removeItem('judiciary_session');
      window.location.href = 'login.html';
    }
  });

  // ===== DRAWER FUNCTIONALITY =====
  const drawer = document.getElementById('drawer');
  const drawerOverlay = document.getElementById('drawer-overlay');
  const menuBtn = document.getElementById('menu-btn');
  const closeDrawerBtn = document.getElementById('close-drawer');
  const drawerItems = document.querySelectorAll('.drawer-item');
  const drawerSectionContents = document.querySelectorAll('.drawer-section-content');

  // Initialize USER-SPECIFIC chat history from localStorage
  const userChatKey = `judiciary_chat_history_${currentUser.userId}`;
  const userSearchKey = `judiciary_search_history_${currentUser.userId}`;
  
  let chatHistory = JSON.parse(localStorage.getItem(userChatKey) || '[]');
  let searchHistory = JSON.parse(localStorage.getItem(userSearchKey) || '[]');

  // Open drawer
  menuBtn.addEventListener('click', () => {
    drawer.classList.add('open');
    drawerOverlay.classList.add('active');
  });

  // Close drawer
  closeDrawerBtn.addEventListener('click', closeDrawer);
  drawerOverlay.addEventListener('click', closeDrawer);

  function closeDrawer() {
    drawer.classList.remove('open');
    drawerOverlay.classList.remove('active');
  }

  // Drawer navigation
  drawerItems.forEach(item => {
    item.addEventListener('click', (e) => {
      e.preventDefault();
      const section = item.dataset.drawerSection;

      // Update active item
      drawerItems.forEach(i => i.classList.remove('active'));
      item.classList.add('active');

      // Show corresponding content
      drawerSectionContents.forEach(s => s.classList.remove('active'));
      document.getElementById(`drawer-${section}`).classList.add('active');
    });
  });

  // Load profile from session user
  function loadProfile() {
    // Load from current session
    document.getElementById('profile-name').textContent = currentUser.name;
    document.getElementById('profile-name-input').value = currentUser.name;
    document.getElementById('profile-email').textContent = currentUser.email;
    document.getElementById('profile-email-input').value = currentUser.email;
    document.getElementById('profile-role').value = currentUser.role;
  }

  // Save profile
  window.saveProfile = function() {
    const newName = document.getElementById('profile-name-input').value;
    const newEmail = document.getElementById('profile-email-input').value;
    const newRole = document.getElementById('profile-role').value;
    
    // Update user in database
    const users = JSON.parse(localStorage.getItem('judiciary_users') || '[]');
    const userIndex = users.findIndex(u => u.id === currentUser.userId);
    
    if (userIndex !== -1) {
      users[userIndex].name = newName;
      users[userIndex].email = newEmail;
      users[userIndex].role = newRole;
      localStorage.setItem('judiciary_users', JSON.stringify(users));
    }
    
    // Update current session
    currentUser.name = newName;
    currentUser.email = newEmail;
    currentUser.role = newRole;
    
    const sessionKey = currentUser.rememberMe ? 'judiciary_session' : 'judiciary_session';
    const storageType = currentUser.rememberMe ? localStorage : sessionStorage;
    storageType.setItem(sessionKey, JSON.stringify(currentUser));
    
    // Update display
    document.getElementById('profile-name').textContent = newName;
    document.getElementById('profile-email').textContent = newEmail;
    document.getElementById('user-name-display').textContent = newName;
    
    alert('Profile updated successfully!');
  };

  // Load settings
  function loadSettings() {
    const settings = JSON.parse(localStorage.getItem('judiciary_settings') || '{}');
    
    console.log('Loading settings:', settings);
    
    // Apply dark mode
    const darkMode = settings.darkMode || false;
    document.getElementById('setting-dark-mode').checked = darkMode;
    if (darkMode) {
      document.body.classList.add('dark-mode');
      console.log('Dark mode enabled');
    } else {
      document.body.classList.remove('dark-mode');
    }
    
    // Load other settings
    if (settings.notifications !== undefined) {
      document.getElementById('setting-notifications').checked = settings.notifications;
    }
    if (settings.saveHistory !== undefined) {
      document.getElementById('setting-save-history').checked = settings.saveHistory;
    } else {
      // Default to enabled
      document.getElementById('setting-save-history').checked = true;
    }
    if (settings.language) {
      document.getElementById('setting-language').value = settings.language;
    }
  }

  // Save settings
  window.saveSettings = function() {
    const darkModeChecked = document.getElementById('setting-dark-mode').checked;
    
    const settings = {
      darkMode: darkModeChecked,
      notifications: document.getElementById('setting-notifications').checked,
      saveHistory: document.getElementById('setting-save-history').checked,
      language: document.getElementById('setting-language').value
    };
    
    console.log('Saving settings:', settings);
    localStorage.setItem('judiciary_settings', JSON.stringify(settings));
    
    // Apply dark mode immediately
    if (darkModeChecked) {
      document.body.classList.add('dark-mode');
      console.log('Dark mode applied');
    } else {
      document.body.classList.remove('dark-mode');
      console.log('Dark mode removed');
    }
    
    alert('Settings saved successfully!');
  };

  // Clear all history (USER-SPECIFIC)
  window.clearAllHistory = function() {
    if (confirm('Are you sure you want to clear all YOUR history? This cannot be undone.')) {
      localStorage.removeItem(userChatKey);
      localStorage.removeItem(userSearchKey);
      chatHistory = [];
      searchHistory = [];
      renderChatHistory();
      renderSearchHistory();
      alert('Your history cleared!');
    }
  };

  // Render chat history
  function renderChatHistory() {
    const chatHistoryList = document.getElementById('chat-history-list');
    
    if (chatHistory.length === 0) {
      chatHistoryList.innerHTML = '<p class="empty-state">No chat history yet. Start a conversation!</p>';
      return;
    }

    chatHistoryList.innerHTML = chatHistory.map((item, index) => `
      <div class="history-item" onclick="loadChatFromHistory(${index})">
        <div class="history-item-title">${item.title || item.message.substring(0, 50) + '...'}</div>
        <div class="history-item-time">${new Date(item.timestamp).toLocaleString()}</div>
      </div>
    `).reverse().join('');
  }

  // Render search history
  function renderSearchHistory() {
    const searchHistoryList = document.getElementById('search-history-list');
    
    if (searchHistory.length === 0) {
      searchHistoryList.innerHTML = '<p class="empty-state">No search history yet.</p>';
      return;
    }

    searchHistoryList.innerHTML = searchHistory.map((item, index) => `
      <div class="history-item" onclick="loadSearchFromHistory('${item.query}')">
        <div class="history-item-title">${item.query}</div>
        <div class="history-item-time">${new Date(item.timestamp).toLocaleString()}</div>
      </div>
    `).reverse().join('');
  }

  // Load chat from history
  window.loadChatFromHistory = function(index) {
    const chat = chatHistory[index];
    if (chat) {
      document.getElementById('user-input').value = chat.message;
      closeDrawer();
    }
  };

  // Load search from history
  window.loadSearchFromHistory = function(query) {
    const searchInput = document.getElementById('law-search-input');
    if (searchInput) {
      searchInput.value = query;
      closeDrawer();
    }
  };

  // Save chat to history (USER-SPECIFIC)
  function saveChatToHistory(message, response) {
    const saveHistory = document.getElementById('setting-save-history');
    const isEnabled = !saveHistory || saveHistory.checked;
    
    console.log('Saving chat to history for user:', currentUser.userId);
    
    if (!isEnabled) {
      console.log('Chat history saving is disabled');
      return;
    }

    const chatEntry = {
      message: message,
      response: response.substring(0, 200),
      timestamp: new Date().toISOString(),
      title: message.substring(0, 50),
      userId: currentUser.userId
    };
    
    chatHistory.push(chatEntry);

    // Keep only last 50 chats
    if (chatHistory.length > 50) {
      chatHistory = chatHistory.slice(-50);
    }

    localStorage.setItem(userChatKey, JSON.stringify(chatHistory));
    console.log('Chat history saved. Total chats:', chatHistory.length);
    renderChatHistory();
  }

  // Save search to history (USER-SPECIFIC)
  function saveSearchToHistory(query) {
    const saveHistory = document.getElementById('setting-save-history');
    if (!saveHistory || !saveHistory.checked) return;

    // Avoid duplicates
    const exists = searchHistory.find(item => item.query === query);
    if (exists) return;

    searchHistory.push({
      query: query,
      timestamp: new Date().toISOString(),
      userId: currentUser.userId
    });

    // Keep only last 30 searches
    if (searchHistory.length > 30) {
      searchHistory = searchHistory.slice(-30);
    }

    localStorage.setItem(userSearchKey, JSON.stringify(searchHistory));
    renderSearchHistory();
  }

  // Initialize on load
  loadProfile();
  loadSettings();
  renderChatHistory();
  renderSearchHistory();

  // Add real-time dark mode toggle
  const darkModeToggle = document.getElementById('setting-dark-mode');
  if (darkModeToggle) {
    darkModeToggle.addEventListener('change', function() {
      const isDarkMode = this.checked;
      console.log('Dark mode toggled:', isDarkMode);
      
      if (isDarkMode) {
        document.body.classList.add('dark-mode');
      } else {
        document.body.classList.remove('dark-mode');
      }
      
      // Auto-save the setting
      const settings = JSON.parse(localStorage.getItem('judiciary_settings') || '{}');
      settings.darkMode = isDarkMode;
      localStorage.setItem('judiciary_settings', JSON.stringify(settings));
    });
  }

  // ===== NAVIGATION =====
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('.section');

  navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const targetSection = link.dataset.section;

      navLinks.forEach(l => l.classList.remove('active'));
      link.classList.add('active');

      sections.forEach(s => s.classList.remove('active'));
      document.getElementById(`${targetSection}-section`).classList.add('active');
    });
  });

  // Chat functionality
  const sendBtn = document.getElementById('send-btn');
  const userInput = document.getElementById('user-input');
  const chatMessages = document.getElementById('chat-messages');
  const loadingOverlay = document.getElementById('loading-overlay');

  // Send message on button click
  sendBtn.addEventListener('click', sendMessage);

  // Send message on Enter key (Shift+Enter for new line)
  userInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  });

  // Ask question from suggestion
  window.askQuestion = function(question) {
    userInput.value = question;
    sendMessage();
  };

  async function sendMessage() {
    const message = userInput.value.trim();
    if (!message) return;

    // Add user message
    addMessage(message, 'user');
    userInput.value = '';

    // Show loading
    showLoading();

    // Get AI response
    try {
      const response = await getAIResponse(message);
      hideLoading();
      addMessage(response, 'ai');
      
      // Save to chat history
      saveChatToHistory(message, response);
    } catch (error) {
      hideLoading();
      console.error('AI Error:', error);
      // Try to get offline response as fallback
      const fallbackResponse = getOfflineResponse(message);
      addMessage(fallbackResponse, 'ai');
      
      // Save to chat history
      saveChatToHistory(message, fallbackResponse);
    }
  }

  function addMessage(text, type) {
    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${type}-message`;

    const avatar = document.createElement('div');
    avatar.className = 'message-avatar';
    avatar.textContent = type === 'ai' ? '⚖️' : '👤';

    const content = document.createElement('div');
    content.className = 'message-content';
    content.innerHTML = formatMessage(text);

    messageDiv.appendChild(avatar);
    messageDiv.appendChild(content);
    chatMessages.appendChild(messageDiv);

    // Scroll to bottom
    chatMessages.scrollTop = chatMessages.scrollHeight;
  }

  function formatMessage(text) {
    if (!text) return '';
    
    // Ensure text is a string
    text = String(text);
    
    // Convert markdown-like formatting to HTML
    text = text.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
    text = text.replace(/\*(.*?)\*/g, '<em>$1</em>');
    
    // Convert newlines to HTML breaks
    text = text.replace(/\n/g, '<br>');
    
    // Format numbered lists
    text = text.replace(/(\d+\.)\s/g, '<br>$1 ');
    
    // Format bullet points
    text = text.replace(/•\s/g, '<br>• ');
    text = text.replace(/- /g, '<br>• ');
    
    // Detect and format sections
    if (text.includes('Section ') || text.includes('Article ')) {
      text = text.replace(/(Section \d+[A-Z]*)/g, '<strong style="color: #1e40af;">$1</strong>');
      text = text.replace(/(Article \d+[A-Z]*)/g, '<strong style="color: #7c3aed;">$1</strong>');
    }
    
    // Format IPC, CrPC mentions
    text = text.replace(/\b(IPC|CrPC|BNS|BNSS)\b/g, '<strong>$1</strong>');
    
    return text;
  }

  async function getAIResponse(userMessage) {
    const { AI_API_KEY, AI_PROVIDER } = window.JUDICIARY_CONFIG;

    console.log('=== Getting AI Response ===');
    console.log('API Key exists:', !!AI_API_KEY);
    console.log('AI Provider:', AI_PROVIDER);

    // ALWAYS try to use API first if key exists
    if (AI_API_KEY && AI_API_KEY.trim() !== '') {
      console.log('Attempting to use AI API...');
      
      if (AI_PROVIDER === 'gemini') {
        return await getGeminiResponse(userMessage);
      } else if (AI_PROVIDER === 'openai') {
        return await getOpenAIResponse(userMessage);
      }
    } else {
      console.warn('No API key found, using offline mode');
    }

    // Only use offline if no API key
    return getOfflineResponse(userMessage);
  }

  async function getGeminiResponse(userMessage) {
    const { AI_API_KEY, GEMINI_API_URL } = window.JUDICIARY_CONFIG;

    console.log('=== Gemini API Call ===');
    console.log('API Key:', AI_API_KEY ? 'Present (' + AI_API_KEY.substring(0, 10) + '...)' : 'Missing');
    console.log('API URL:', GEMINI_API_URL);
    console.log('User Message:', userMessage);

    const systemPrompt = `You are a highly knowledgeable legal AI assistant specialized in Indian law. You have comprehensive expertise in:

1. Indian Penal Code (IPC) - All sections and amendments
2. Criminal Procedure Code (CrPC) - Procedures and provisions
3. Indian Constitution - All articles and fundamental rights
4. Civil laws and procedures
5. Legal precedents and landmark judgments
6. Motor Vehicles Act (for traffic-related queries)
7. Consumer Protection Act
8. Family laws (Hindu Marriage Act, Muslim Personal Law, etc.)

When answering:
- Provide COMPLETE, DETAILED, and COMPREHENSIVE legal information
- Never truncate or cut off your response mid-sentence
- Cite specific section numbers and articles with full explanations
- Explain in clear, simple language with thorough coverage
- Give practical examples and complete procedures
- Mention relevant case laws if applicable
- Cover all aspects of the query without leaving information incomplete
- Structure long responses with clear headings and sections`;

    const fullPrompt = `${systemPrompt}\n\nUser Question: ${userMessage}\n\nProvide a COMPLETE and comprehensive legal answer (do not truncate or leave incomplete):`;

    try {
      const url = `${GEMINI_API_URL}?key=${AI_API_KEY}`;
      console.log('=== GEMINI API REQUEST ===');
      console.log('Full URL:', url);
      console.log('Making API call to Gemini...');
      
      const requestBody = {
        contents: [{
          parts: [{
            text: fullPrompt
          }]
        }],
        generationConfig: {
          temperature: 0.7,
          topK: 40,
          topP: 0.95,
          maxOutputTokens: 8192,
        }
      };

      console.log('Request body:', JSON.stringify(requestBody, null, 2));
      
      const response = await fetch(url, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(requestBody)
      });

      console.log('=== GEMINI API RESPONSE ===');
      console.log('Response status:', response.status);
      console.log('Response status text:', response.statusText);
      console.log('Response ok:', response.ok);
      console.log('Response headers:', [...response.headers.entries()]);

      // Get response text first
      const responseText = await response.text();
      console.log('Raw response text:', responseText);

      // Try to parse as JSON
      let data;
      try {
        data = JSON.parse(responseText);
      } catch (parseError) {
        console.error('Failed to parse response as JSON:', parseError);
        throw new Error('Invalid JSON response from API');
      }

      console.log('Parsed API Response:', JSON.stringify(data, null, 2));

      if (!response.ok) {
        console.error('❌ Gemini API Error Response:', data);
        throw new Error(`API Error (${response.status}): ${data.error?.message || 'Unknown error'}`);
      }
      
      if (!data.candidates || !data.candidates[0] || !data.candidates[0].content) {
        console.error('❌ Invalid response structure:', data);
        throw new Error('Invalid API response structure');
      }
      
      const aiResponseText = data.candidates[0].content.parts[0].text;
      console.log('✅ AI Response received:', aiResponseText.substring(0, 100) + '...');
      return aiResponseText;
      
    } catch (error) {
      console.error('=== ❌ Gemini API Error ===');
      console.error('Error type:', error.name);
      console.error('Error message:', error.message);
      console.error('Full error:', error);
      
      // Show user-friendly error message
      return `⚠️ **AI Connection Error**\n\nI couldn't connect to the Gemini AI service. This might be because:\n- Network connection issue\n- API key problem\n- API quota exceeded\n\n**However, I can still help using my offline legal database!**\n\nLet me search my knowledge base for: "${userMessage}"\n\n---\n\n` + getOfflineResponse(userMessage);
    }
  }

  async function getOpenAIResponse(userMessage) {
    const { AI_API_KEY, OPENAI_API_URL, OPENAI_MODEL } = window.JUDICIARY_CONFIG;

    const response = await fetch(OPENAI_API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${AI_API_KEY}`
      },
      body: JSON.stringify({
        model: OPENAI_MODEL,
        messages: [
          {
            role: 'system',
            content: 'You are a legal AI assistant specialized in Indian law with comprehensive knowledge of IPC, CrPC, Constitution, and case laws.'
          },
          {
            role: 'user',
            content: userMessage
          }
        ]
      })
    });

    const data = await response.json();
    return data.choices[0].message.content;
  }

  // Offline responses for common questions (fallback when no API key)
  function getOfflineResponse(userMessage) {
    const message = userMessage.toLowerCase();
    
    console.log('=== Using Offline Knowledge Base ===');

    // Check if legal database is loaded
    if (window.LEGAL_DATABASE) {
      // Search in IPC sections
      const sectionMatch = message.match(/section\s*(\d+[a-z]*)/i);
      if (sectionMatch) {
        const sectionNum = sectionMatch[1];
        
        // Check IPC
        if (window.LEGAL_DATABASE.ipc[sectionNum]) {
          const section = window.LEGAL_DATABASE.ipc[sectionNum];
          return formatLegalSection(section, 'IPC');
        }
        
        // Check CrPC
        if (window.LEGAL_DATABASE.crpc[sectionNum]) {
          const section = window.LEGAL_DATABASE.crpc[sectionNum];
          return formatLegalSection(section, 'CrPC');
        }
      }

      // Check for Article
      const articleMatch = message.match(/article\s*(\d+[a-z]*)/i);
      if (articleMatch) {
        const articleNum = articleMatch[1];
        if (window.LEGAL_DATABASE.constitution[articleNum]) {
          const article = window.LEGAL_DATABASE.constitution[articleNum];
          return formatConstitutionArticle(article);
        }
      }

      // Check for specific keywords in database
      for (const [sectionNum, section] of Object.entries(window.LEGAL_DATABASE.ipc)) {
        if (section.keywords && section.keywords.some(kw => message.includes(kw.toLowerCase()))) {
          return formatLegalSection(section, 'IPC');
        }
      }

      // Check procedures
      if (message.includes('fir') || message.includes('first information')) {
        return formatProcedure(window.LEGAL_DATABASE.procedures.FIR);
      }

      if (message.includes('bail')) {
        return formatProcedure(window.LEGAL_DATABASE.procedures.BAIL);
      }

      // Search in constitution
      if (message.includes('privacy') && window.LEGAL_DATABASE.constitution["21"]) {
        return formatConstitutionArticle(window.LEGAL_DATABASE.constitution["21"]);
      }

      if (message.includes('equality') && window.LEGAL_DATABASE.constitution["14"]) {
        return formatConstitutionArticle(window.LEGAL_DATABASE.constitution["14"]);
      }
    }

    // Default response if nothing found
    return `I can help you with information about Indian laws, including:

**Indian Penal Code (IPC):**
- Section 302: Murder
- Section 420: Cheating
- Section 376: Rape
- Section 498A: Cruelty
- Section 307: Attempt to murder
- Section 304B: Dowry death
- And many more...

**Criminal Procedure Code (CrPC):**
- Section 154: FIR
- Section 437: Bail (non-bailable offenses)
- Section 438: Anticipatory bail
- Section 482: High Court inherent powers

**Constitution of India:**
- Article 14: Equality before law
- Article 21: Life and liberty
- Article 226: High Court writs

**Procedures:**
- How to file FIR
- Bail process
- Court procedures

Please ask me about specific sections, articles, or legal procedures!`;
  }

  function formatLegalSection(section, type) {
    let response = `**Section ${section.section} ${type} - ${section.title}**\n\n`;
    response += `**Act:** ${section.act}\n\n`;
    response += `**Content:** ${section.content}\n\n`;
    response += `**Explanation:** ${section.explanation}\n\n`;
    
    if (section.punishment) {
      response += `**Punishment:** ${section.punishment}\n\n`;
    }
    
    if (section.cognizable !== undefined) {
      response += `**Nature:**\n`;
      response += `- Cognizable: ${section.cognizable ? 'Yes' : 'No'}\n`;
      response += `- Bailable: ${section.bailable ? 'Yes' : 'No'}\n`;
      if (section.compoundable !== undefined) {
        response += `- Compoundable: ${section.compoundable ? 'Yes' : 'No'}\n`;
      }
      response += `\n`;
    }

    if (section.essentialElements && section.essentialElements.length > 0) {
      response += `**Essential Elements:**\n`;
      section.essentialElements.forEach((elem, i) => {
        response += `${i + 1}. ${elem}\n`;
      });
      response += `\n`;
    }

    if (section.relatedSections && section.relatedSections.length > 0) {
      response += `**Related Sections:** ${section.relatedSections.join(', ')}\n\n`;
    }

    if (section.landmarks && section.landmarks.length > 0) {
      response += `**Landmark Cases:**\n`;
      section.landmarks.forEach(landmark => {
        response += `- ${landmark}\n`;
      });
    }

    return response;
  }

  function formatConstitutionArticle(article) {
    let response = `**Article ${article.article} - ${article.title}**\n\n`;
    response += `**Part:** ${article.part}\n\n`;
    response += `**Content:** ${article.content}\n\n`;
    response += `**Explanation:** ${article.explanation}\n\n`;

    if (article.writs && article.writs.length > 0) {
      response += `**Writs Available:**\n`;
      article.writs.forEach(writ => {
        response += `- ${writ}\n`;
      });
      response += `\n`;
    }

    if (article.landmarks && article.landmarks.length > 0) {
      response += `**Landmark Cases:**\n`;
      article.landmarks.forEach(landmark => {
        response += `- ${landmark}\n`;
      });
    }

    return response;
  }

  function formatProcedure(procedure) {
    let response = `**${procedure.title}**\n\n`;
    
    if (procedure.types) {
      response += `**Types:**\n`;
      for (const [type, desc] of Object.entries(procedure.types)) {
        response += `- **${type}:** ${desc}\n`;
      }
      response += `\n`;
    }

    if (procedure.steps && procedure.steps.length > 0) {
      response += `**Procedure:**\n`;
      procedure.steps.forEach(step => {
        response += `${step}\n`;
      });
      response += `\n`;
    }

    if (procedure.rights && procedure.rights.length > 0) {
      response += `**Your Rights:**\n`;
      procedure.rights.forEach(right => {
        response += `- ${right}\n`;
      });
      response += `\n`;
    }

    if (procedure.factors && procedure.factors.length > 0) {
      response += `**Factors Considered:**\n`;
      procedure.factors.forEach(factor => {
        response += `- ${factor}\n`;
      });
      response += `\n`;
    }

    if (procedure.relatedLaws && procedure.relatedLaws.length > 0) {
      response += `**Related Laws:** ${procedure.relatedLaws.join(', ')}\n`;
    }

    if (procedure.process && procedure.process.length > 0) {
      response += `**Process:**\n`;
      procedure.process.forEach(step => {
        response += `${step}\n`;
      });
    }

    return response;
  }

  // Case Analyzer
  const analyzeCaseBtn = document.getElementById('analyze-case-btn');
  const analysisResults = document.getElementById('analysis-results');
  const analysisContent = document.getElementById('analysis-content');

  analyzeCaseBtn.addEventListener('click', async () => {
    const caseType = document.getElementById('case-type').value;
    const caseDescription = document.getElementById('case-description').value.trim();

    if (!caseType || !caseDescription) {
      alert('Please select case type and provide description');
      return;
    }

    showLoading();

    try {
      const analysis = await analyzeCaseWithAI(caseType, caseDescription);
      hideLoading();
      
      analysisContent.innerHTML = formatMessage(analysis);
      analysisResults.classList.remove('hidden');
    } catch (error) {
      hideLoading();
      alert('Error analyzing case. Please try again.');
      console.error(error);
    }
  });

  async function analyzeCaseWithAI(caseType, description) {
    const prompt = `Analyze this ${caseType} case and provide:
1. Relevant IPC sections applicable
2. Relevant laws and acts
3. Legal precedents (if any)
4. Suggested course of action
5. Important points to consider

Case Description: ${description}`;

    return await getAIResponse(prompt);
  }

  // Law Search
  const lawSearchBtn = document.getElementById('law-search-btn');
  const lawResults = document.getElementById('law-results');

  lawSearchBtn.addEventListener('click', async () => {
    const query = document.getElementById('law-search').value.trim();
    if (!query) return;

    showLoading();
    const results = await searchLaws(query);
    hideLoading();

    lawResults.innerHTML = formatMessage(results);
  });

  async function searchLaws(query) {
    return await getAIResponse(`Search for: ${query}. Provide relevant IPC sections, acts, and legal information.`);
  }

  window.loadLawCategory = async function(category) {
    showLoading();
    const categoryInfo = await getAIResponse(`Provide overview and key sections of ${category.toUpperCase()} (Indian law)`);
    hideLoading();
    lawResults.innerHTML = formatMessage(categoryInfo);
  };

  // Precedents Search
  const precedentSearchBtn = document.getElementById('precedent-search-btn');
  const precedentsResults = document.getElementById('precedents-results');

  precedentSearchBtn.addEventListener('click', async () => {
    const query = document.getElementById('precedent-search').value.trim();
    if (!query) return;

    showLoading();
    const results = await searchPrecedents(query);
    hideLoading();

    precedentsResults.innerHTML = formatMessage(results);
  });

  async function searchPrecedents(query) {
    return await getAIResponse(`Find landmark judgments and case laws related to: ${query}. Include case names, year, and key points.`);
  }

  // Loading overlay functions
  function showLoading() {
    loadingOverlay.classList.remove('hidden');
  }

  function hideLoading() {
    loadingOverlay.classList.add('hidden');
  }

  console.log('Judiciary AI System loaded successfully!');
})();
