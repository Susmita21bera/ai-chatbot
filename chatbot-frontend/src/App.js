import React from 'react';
import ChatBot from 'react-chatbotify';
import axios from 'axios';

function App() {
  // Function to handle messages and call your Python backend
  const handleAIMessage = async (params) => {
    try {
      // Show loading state
      params.injectMessage("Thinking...", true);
      
      // Call your Python backend API
      const response = await axios.post('http://10.85.69.238:8000/api/chat', {
        message: params.userInput
      });
      
      // Remove the loading message and inject the AI response
      params.injectMessage(response.data.response);
      
    } catch (error) {
      console.error('Error calling API:', error);
      params.injectMessage("Sorry, I'm having trouble connecting to the AI service. Please try again later.");
    }
    
    // Return false to prevent default message handling
    return false;
  };

  // Define the chat flow
  const flow = {
    start: {
      message: "Hello! I'm an AI assistant powered by GPT-4. How can I help you today?",
      path: "chat",
    },
    chat: {
      message: handleAIMessage, // Use our custom handler
      transition: { duration: 0 },
      chatDisabled: false,
    },
  };

  // Custom styles
  const styles = {
    chatButton: {
      backgroundColor: '#3B82F6',
    },
    botMessageBox: {
      backgroundColor: '#3B82F6',
    },
    userMessageBox: {
      backgroundColor: '#4B5563',
    },
  };

  // Chatbot settings
  const settings = {
    header: {
      title: "AI Assistant",
      backgroundColor: "#2563EB",
      textColor: "white",
      showAvatar: true,
      avatar: "https://cdn-icons-png.flaticon.com/512/4711/4711986.png",
    },
    notification: {
      disabled: true,
    },
    chatHistory: {
      disabled: false,
      maxEntries: 10,
    },
  };

  return (
    <div className="App" style={{ height: '100vh' }}>
      <h1>My AI Chatbot</h1>
      <ChatBot 
        flow={flow} 
        styles={styles} 
        settings={settings} 
      />
    </div>
  );
}

export default App;

