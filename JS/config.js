// Configuration for AI API
window.JUDICIARY_CONFIG = {
  // You can use OpenAI, Google Gemini, or any other AI API
  // For now, we'll use a free alternative or you can add your API key
  AI_API_KEY: 'AIzaSyAWdTyO2kRxVLi-pO4JaWuXwivd0a5SDXM', // Add your API key here
  AI_PROVIDER: 'gemini', // 'openai' or 'gemini'
  
  // Gemini API (Free tier available)
  GEMINI_API_URL: 'https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent',
  
  // OpenAI API (Paid)
  OPENAI_API_URL: 'https://api.openai.com/v1/chat/completions',
  OPENAI_MODEL: 'gpt-4'
};
