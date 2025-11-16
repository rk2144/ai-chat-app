import { Message } from '../types';

// Mock AI responses for testing
const mockResponses = [
  "Hello! I'm your AI assistant. How can I help you today?",
  "I understand you're asking about: {message}. Let me help you with that.",
  "That's an interesting question! Here's what I think about it.",
  "I'd be happy to assist you with that. Could you provide more details?",
  "Thanks for your message! I'm here to help you with any information you need.",
  "I see what you're looking for. Let me provide some helpful information.",
  "That's a great point! Here's my perspective on this topic.",
  "I understand your question. Let me share some insights with you.",
  "Hello there! I'm ready to chat and help you with anything you need.",
  "I appreciate your message. How can I assist you further?",
  "That's a thoughtful question. Let me give you a detailed response.",
  "I'm here to help! What else would you like to know?",
  "Interesting question! Here's what I can tell you about that.",
  "I understand your query. Let me provide you with the best answer I can.",
  "Hello! Thanks for reaching out. I'm excited to help you today."
];

export const sendMessageToAI = async (message: string, history: Message[]): Promise<string> => {
  console.log('Using Mock API - Message:', message);
  
  // Simulate API delay (1-2 seconds)
  const delay = Math.random() * 1000 + 1000;
  await new Promise(resolve => setTimeout(resolve, delay));
  
  // Sometimes simulate random errors for testing (10% chance)
  if (Math.random() < 0.1) {
    throw new Error('Mock API error for testing');
  }
  
  // Get a random response or create a contextual one
  let response = mockResponses[Math.floor(Math.random() * mockResponses.length)];
  
  // Replace {message} with actual user message
  response = response.replace('{message}', `"${message}"`);
  
  // Add some contextual intelligence
  if (message.toLowerCase().includes('hello') || message.toLowerCase().includes('hi')) {
    response = "Hello! 👋 I'm your AI assistant. How can I help you today?";
  } else if (message.toLowerCase().includes('how are you')) {
    response = "I'm doing great, thank you for asking! I'm here and ready to help you with anything you need. How can I assist you today?";
  } else if (message.toLowerCase().includes('name')) {
    response = "I'm your AI chat assistant! I'm here to help you with conversations, answer questions, and assist with any information you need. What would you like to call me?";
  } else if (message.toLowerCase().includes('thank')) {
    response = "You're welcome! 😊 I'm glad I could help. Is there anything else you'd like to know or discuss?";
  } else if (message.toLowerCase().includes('weather')) {
    response = "I don't have real-time weather data in this demo, but I can help you with general information about weather patterns or answer other questions you might have!";
  } else if (message.toLowerCase().includes('help')) {
    response = "Of course! I can help you with:\n• Answering questions\n• Having conversations\n• Providing information\n• Brainstorming ideas\n• And much more!\n\nWhat would you like help with specifically?";
  }
  
  return response;
};