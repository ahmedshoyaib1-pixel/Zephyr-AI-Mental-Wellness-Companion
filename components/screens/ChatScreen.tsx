
import React, { useState, useRef, useEffect } from 'react';
import { Send, Bot, User, Trash2, Mic, ThumbsUp, ThumbsDown } from 'lucide-react';
import { ChatMessage, FeedbackType, SessionFeedback } from '../../types';
import { getChatResponseStream } from '../../services/geminiService';

const CHAT_HISTORY_KEY = 'zephyr-chat-history';

// TypeScript interfaces for the Web Speech API
interface SpeechRecognitionEvent extends Event {
  results: SpeechRecognitionResultList;
}
interface SpeechRecognitionErrorEvent extends Event {
    error: string;
}
interface SpeechRecognition extends EventTarget {
  continuous: boolean;
  interimResults: boolean;
  lang: string;
  start(): void;
  stop(): void;
  onresult: (event: SpeechRecognitionEvent) => void;
  onerror: (event: SpeechRecognitionErrorEvent) => void;
  onend: () => void;
}
declare global {
  interface Window {
    SpeechRecognition: new () => SpeechRecognition;
    webkitSpeechRecognition: new () => SpeechRecognition;
  }
}


const ChatBubble: React.FC<{ message: ChatMessage; onFeedback: (messageId: string, feedback: FeedbackType) => void; }> = ({ message, onFeedback }) => {
  const isUser = message.sender === 'user';
  return (
    <div className={`flex items-start gap-3 ${isUser ? 'justify-end' : 'justify-start'}`}>
      {!isUser && (
        <div className="flex-shrink-0 w-8 h-8 rounded-full bg-slate-200 flex items-center justify-center">
          <Bot className="w-5 h-5 text-slate-500" />
        </div>
      )}
      <div className="flex flex-col group">
        <div
          className={`max-w-xs md:max-w-md px-4 py-3 rounded-2xl ${
            isUser
              ? 'bg-blue-600 text-white rounded-br-lg'
              : 'bg-white text-slate-800 border border-slate-200 rounded-bl-lg'
          }`}
        >
          <p className="text-sm">
            {message.text}
            {message.isStreaming && <span className="inline-block w-2 h-4 bg-slate-600 animate-pulse ml-1" />}
          </p>
        </div>
         {!isUser && !message.isStreaming && (
            <div className="flex items-center gap-2 mt-2 opacity-0 group-hover:opacity-100 transition-opacity">
                <button onClick={() => onFeedback(message.id, 'like')} className={`p-1 rounded-full ${message.feedback?.type === 'like' ? 'bg-blue-100 text-blue-600' : 'text-slate-400 hover:bg-slate-100'}`}>
                    <ThumbsUp size={14} />
                </button>
                 <button onClick={() => onFeedback(message.id, 'dislike')} className={`p-1 rounded-full ${message.feedback?.type === 'dislike' ? 'bg-red-100 text-red-600' : 'text-slate-400 hover:bg-slate-100'}`}>
                    <ThumbsDown size={14} />
                </button>
            </div>
        )}
      </div>
       {isUser && (
        <div className="flex-shrink-0 w-8 h-8 rounded-full bg-slate-700 flex items-center justify-center">
          <User className="w-5 h-5 text-white" />
        </div>
      )}
    </div>
  );
};


const ChatScreen: React.FC = () => {
  const initialMessage: ChatMessage[] = [{ id: '1', text: "Hello! I'm Zephyr, your AI companion. How can I help you today?", sender: 'ai' }];
  
  const [messages, setMessages] = useState<ChatMessage[]>(() => {
    try {
      const savedMessages = localStorage.getItem(CHAT_HISTORY_KEY);
      if (savedMessages) {
        const parsedMessages = JSON.parse(savedMessages);
        if (Array.isArray(parsedMessages) && parsedMessages.length > 0) {
          return parsedMessages;
        }
      }
    } catch (error) {
      console.error("Failed to load chat history from localStorage", error);
    }
    return initialMessage;
  });

  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [micSupported, setMicSupported] = useState(false);
  const recognitionRef = useRef<SpeechRecognition | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const [micPermissionError, setMicPermissionError] = useState('');

  // Check for microphone permission and support
  useEffect(() => {
    const checkMicPermission = async () => {
        if (!navigator.permissions) {
            console.log("Permissions API not supported.");
            return;
        }
        try {
            const permissionStatus = await navigator.permissions.query({ name: 'microphone' as PermissionName });
            if (permissionStatus.state === 'denied') {
                setMicPermissionError('Microphone access denied. Please enable it in your browser settings to use voice input.');
                setMicSupported(false);
            }
             permissionStatus.onchange = () => {
                if(permissionStatus.state === 'denied') {
                   setMicPermissionError('Microphone access denied. Please enable it in your browser settings to use voice input.');
                   setMicSupported(false);
                } else {
                   setMicPermissionError('');
                }
            };
        } catch (error) {
            console.error("Error checking microphone permissions:", error);
        }
    };

    const SpeechRecognitionAPI = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (SpeechRecognitionAPI) {
      setMicSupported(true);
      checkMicPermission();

      const recognition = new SpeechRecognitionAPI();
      recognition.continuous = false;
      recognition.interimResults = true;
      recognition.lang = 'en-US';

      recognition.onresult = (event) => {
        let transcript = '';
        for (let i = 0; i < event.results.length; i++) {
            transcript += event.results[i][0].transcript;
        }
        setInput(transcript);
      };
      
      recognition.onerror = (event) => {
        console.error('Speech recognition error:', event.error);
        if (event.error === 'not-allowed') {
            setMicPermissionError('Microphone access denied. Please enable it in your browser settings to use voice input.');
        }
        setIsListening(false);
      };

      recognition.onend = () => {
        setIsListening(false);
      };
      
      recognitionRef.current = recognition;
    } else {
      console.log("Speech recognition not supported in this browser.");
      setMicSupported(false);
    }
  }, []);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(scrollToBottom, [messages]);

  useEffect(() => {
    try {
      const messagesToSave = messages.map(({ isStreaming, ...rest }) => rest);
      localStorage.setItem(CHAT_HISTORY_KEY, JSON.stringify(messagesToSave));
    } catch (error) {
      console.error("Failed to save chat history to localStorage", error);
    }
  }, [messages]);

  const handleSend = async () => {
    if (input.trim() === '' || isLoading) return;

    const userMessage: ChatMessage = {
      id: Date.now().toString(),
      text: input,
      sender: 'user',
    };
    setMessages((prev) => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    const aiMessageId = (Date.now() + 1).toString();
    const aiMessage: ChatMessage = {
      id: aiMessageId,
      text: '',
      sender: 'ai',
      isStreaming: true,
    };
    setMessages((prev) => [...prev, aiMessage]);

    try {
      const stream = getChatResponseStream(input);
      let fullResponse = '';
      for await (const chunk of stream) {
        fullResponse += chunk;
        setMessages((prev) =>
          prev.map((msg) =>
            msg.id === aiMessageId ? { ...msg, text: fullResponse } : msg
          )
        );
      }
      setMessages((prev) =>
          prev.map((msg) =>
            msg.id === aiMessageId ? { ...msg, isStreaming: false } : msg
          )
        );
    } catch (error) {
       setMessages((prev) =>
          prev.map((msg) =>
            msg.id === aiMessageId ? { ...msg, text: "Sorry, I encountered an error.", isStreaming: false } : msg
          )
        );
    } finally {
      setIsLoading(false);
    }
  };

  const handleClearChat = () => {
    if (window.confirm("Are you sure you want to clear the entire chat history? This action cannot be undone.")) {
      localStorage.removeItem(CHAT_HISTORY_KEY);
      setMessages(initialMessage);
    }
  };

  const handleMicClick = () => {
    if (!recognitionRef.current || micPermissionError) return;
    
    if (isListening) {
      recognitionRef.current.stop();
    } else {
       recognitionRef.current.start();
    }
    setIsListening(!isListening);
  };

  const handleFeedback = (messageId: string, feedbackType: FeedbackType) => {
    setMessages(prevMessages => 
        prevMessages.map(msg => {
            if (msg.id === messageId) {
                // If the same feedback is clicked again, remove it.
                if (msg.feedback?.type === feedbackType) {
                    return { ...msg, feedback: null };
                }
                const newFeedback: SessionFeedback = {
                    type: feedbackType,
                    timestamp: new Date().toISOString()
                };
                console.log("Feedback Submitted:", { messageId, ...newFeedback });
                return { ...msg, feedback: newFeedback };
            }
            return msg;
        })
    );
  };

  return (
    <div className="flex flex-col h-[calc(100vh-6rem)] md:h-[calc(100vh-4rem)] animate-fade-in">
        <div className="flex justify-between items-center pb-4 border-b border-slate-200">
          <h1 className="text-3xl font-bold text-slate-900">Chat with Zephyr</h1>
          <button
            onClick={handleClearChat}
            className="p-2 text-slate-500 hover:bg-slate-200 hover:text-slate-800 rounded-full transition-colors"
            aria-label="Clear chat history"
            title="Clear chat history"
          >
            <Trash2 size={20} />
          </button>
        </div>
        <div className="flex-grow overflow-y-auto p-4 space-y-6">
            {messages.map((msg) => (
                <ChatBubble key={msg.id} message={msg} onFeedback={handleFeedback} />
            ))}
             <div ref={messagesEndRef} />
        </div>
        <div className="p-4 bg-slate-50 border-t border-slate-200">
            <div className="flex items-center bg-white rounded-full p-1 shadow-sm border border-slate-200">
                <input
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                    placeholder={isListening ? "Listening..." : "Type your message..."}
                    className="flex-grow bg-transparent px-4 focus:outline-none"
                    disabled={isLoading}
                />
                 {micSupported && (
                  <button
                    type="button"
                    onClick={handleMicClick}
                    disabled={isLoading || !!micPermissionError}
                    className={`p-3 rounded-full transition-colors ${
                      isListening
                        ? 'bg-red-500 text-white animate-pulse'
                        : micPermissionError ? 'text-slate-400 bg-slate-100 cursor-not-allowed' : 'text-slate-500 hover:bg-slate-100'
                    }`}
                    aria-label={isListening ? 'Stop listening' : 'Start listening'}
                    title={micPermissionError ? "Microphone access is denied" : "Use voice input"}
                  >
                    <Mic size={24} />
                  </button>
                )}
                <button
                    onClick={handleSend}
                    disabled={isLoading || input.trim() === ''}
                    className="bg-blue-600 rounded-full p-3 ml-2 text-white hover:bg-blue-700 disabled:bg-slate-400 transition-colors"
                >
                    <Send size={20} />
                </button>
            </div>
             {micPermissionError && (
              <p className="text-xs text-red-600 text-center mt-2">{micPermissionError}</p>
            )}
        </div>
    </div>
  );
};

export default ChatScreen;