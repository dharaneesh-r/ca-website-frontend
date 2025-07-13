"use client";
import React, { useState, useRef, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FiMessageSquare,
  FiX,
  FiSend,
  FiChevronDown,
  FiExternalLink,
} from "react-icons/fi";
import {
  FaRobot,
  FaRegLightbulb,
  FaRegClock,
  FaRegFileAlt,
} from "react-icons/fa";

const Chatbot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      id: 1,
      text: "Hello! I'm AuditPro AI Assistant. How can I help you with legal, tax, or business services today?",
      sender: "bot",
      timestamp: new Date(),
      links: [],
      suggestions: [],
    },
  ]);
  const [inputValue, setInputValue] = useState("");
  const [isMinimized, setIsMinimized] = useState(false);
  const [isTyping, setIsTyping] = useState(false);
  const [conversationHistory, setConversationHistory] = useState([]);
  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);

  // Knowledge base URLs and resources
  const knowledgeBase = {
    "ITR Filing": [
      {
        title: "Step-by-Step ITR Filing Guide",
        url: "https://auditpro-mauve.vercel.app/guides/itr-filing",
        icon: <FaRegFileAlt />,
      },
      {
        title: "Documents Required for ITR",
        url: "https://auditpro-mauve.vercel.app/resources/itr-documents",
        icon: <FaRegFileAlt />,
      },
      {
        title: "Common ITR Mistakes to Avoid",
        url: "https://auditpro-mauve.vercel.app/blog/itr-mistakes",
        icon: <FaRegLightbulb />,
      },
    ],
    GST: [
      {
        title: "GST Registration Process",
        url: "https://auditpro-mauve.vercel.app/guides/gst-registration",
        icon: <FaRegFileAlt />,
      },
      {
        title: "GST Return Filing Calendar",
        url: "https://auditpro-mauve.vercel.app/resources/gst-calendar",
        icon: <FaRegClock />,
      },
      {
        title: "GST Rate Finder Tool",
        url: "https://auditpro-mauve.vercel.app/tools/gst-rates",
        icon: <FaRegLightbulb />,
      },
    ],
    "Company Registration": [
      {
        title: "Private Limited Company Registration",
        url: "https://auditpro-mauve.vercel.app/private-limited-company-registration",
        icon: <FaRegLightbulb />,
      },
      {
        title: "Company Registration Checklist",
        url: "https://auditpro-mauve.vercel.app/company-registration",
        icon: <FaRegFileAlt />,
      },
    ],
    "Tax Planning": [
      {
        title: "Year-Round Tax Saving Strategies",
        url: "https://auditpro-mauve.vercel.app/guides/tax-planning",
        icon: <FaRegLightbulb />,
      },
      {
        title: "Section 80C Deductions Explained",
        url: "https://auditpro-mauve.vercel.app/resources/80c-deductions",
        icon: <FaRegFileAlt />,
      },
    ],
  };

  // Enhanced response handler with NLP simulation
  const generateResponse = useCallback(
    async (userInput) => {
      setIsTyping(true);

      // Simulate API call to your backend AI service
      try {
        // In a real implementation, you would call your actual API endpoint
        // const response = await axios.post('/api/chatbot', {
        //   message: userInput,
        //   history: conversationHistory
        // });

        // For demo purposes, we'll simulate the API response
        await new Promise((resolve) => setTimeout(resolve, 1000));

        const lowerInput = userInput.toLowerCase();
        let response = {
          text: "",
          links: [],
          suggestions: [],
          action: "",
        };

        // Basic NLP pattern matching (replace with actual NLP in production)
        if (lowerInput.includes("itr") || lowerInput.includes("income tax")) {
          response.text = `For ITR filing services, we offer:
        
        • ITR-1 (Salaried Individuals)
        • ITR-2 (Capital Gains)
        • ITR-3 (Business Income)
        • ITR-4 (Presumptive Taxation)
        
        Here are some helpful resources:`;
          response.links = knowledgeBase["ITR Filing"];
          response.suggestions = [
            "ITR due dates",
            "Documents needed for ITR",
            "ITR filing fees",
          ];
          response.action =
            "Would you like me to connect you with a tax expert for personalized assistance?";
        } else if (lowerInput.includes("gst")) {
          response.text = `For GST services, we provide:
        
        • New GST registration
        • GST modification
        • GST cancellation
        • GST return filing
        
        These resources might help:`;
          response.links = knowledgeBase["GST"];
          response.suggestions = [
            "GST filing frequency",
            "GST penalties",
            "GST refund process",
          ];
          response.action =
            "Shall I check if you qualify for the composition scheme?";
        } else if (
          lowerInput.includes("company") ||
          lowerInput.includes("register")
        ) {
          response.text = `We specialize in company registration:
        
        • Private Limited Company
        • LLP Formation
        • One Person Company
        • Section 8 Company
        
        Check these guides:`;
          response.links = knowledgeBase["Company Registration"];
          response.suggestions = [
            "Cost of registration",
            "Time required",
            "Post-registration compliance",
          ];
          response.action =
            "Can I help you compare different business structures?";
        } else if (
          lowerInput.includes("tax plan") ||
          lowerInput.includes("save tax")
        ) {
          response.text = `Our tax planning services include:
        
        • Year-round tax strategy
        • Investment planning
        • Business restructuring
        • NRI taxation
        
        Explore these articles:`;
          response.links = knowledgeBase["Tax Planning"];
          response.suggestions = [
            "Section 80C options",
            "Tax saving investments",
            "Business expense optimization",
          ];
          response.action = "Would you like a free tax health check?";
        } else {
          response.text = `I'm trained to assist with:
        
        • Income Tax Filing (ITR)
        • GST Registration & Compliance
        • Company Incorporation
        • Tax Planning Strategies
        
        Here are some common questions I can help with:`;
          response.suggestions = [
            "How to file ITR?",
            "What's the GST registration process?",
            "Cost of company registration",
            "Tax saving options for FY 2023-24",
          ];
        }

        return response;
      } finally {
        setIsTyping(false);
      }
    },
    [conversationHistory]
  );

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = async (e) => {
    e.preventDefault();
    if (!inputValue.trim()) return;

    // Add user message
    const userMessage = {
      id: Date.now(),
      text: inputValue,
      sender: "user",
      timestamp: new Date(),
      links: [],
      suggestions: [],
    };

    setMessages((prev) => [...prev, userMessage]);
    setConversationHistory((prev) => [
      ...prev,
      { role: "user", content: inputValue },
    ]);
    setInputValue("");

    // Generate and add bot response
    const botResponse = await generateResponse(inputValue);
    const botMessage = {
      id: Date.now() + 1,
      text: botResponse.text,
      sender: "bot",
      timestamp: new Date(),
      links: botResponse.links,
      suggestions: botResponse.suggestions,
      action: botResponse.action,
    };

    setMessages((prev) => [...prev, botMessage]);
    setConversationHistory((prev) => [
      ...prev,
      { role: "assistant", content: botResponse.text },
    ]);
  };

  const handleSuggestionClick = async (suggestion) => {
    setInputValue(suggestion);
    if (inputRef.current) {
      inputRef.current.focus();
    }
    // Auto-submit the suggestion
    await handleSendMessage({ preventDefault: () => {} });
  };

  const toggleChat = () => {
    setIsOpen(!isOpen);
    if (!isOpen) {
      setIsMinimized(false);
    }
  };

  const toggleMinimize = () => {
    setIsMinimized(!isMinimized);
  };

  const formatTime = (date) => {
    return date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
  };

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {/* Chatbot toggle button */}
      <motion.button
        onClick={toggleChat}
        className="bg-gradient-to-br from-blue-600 to-purple-600 text-white p-4 rounded-full shadow-lg flex items-center justify-center"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
      >
        {isOpen ? <FiX size={24} /> : <FiMessageSquare size={24} />}
      </motion.button>

      {/* Chatbot window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            transition={{ type: "spring", damping: 25 }}
            className={`absolute bottom-16 right-0 w-full max-w-md bg-white dark:bg-gray-800 rounded-lg shadow-xl overflow-hidden ${
              isMinimized ? "h-16" : "h-[500px]"
            }`}
            style={{ width: "350px" }}
          >
            {/* Chat header */}
            <div
              className="bg-gradient-to-r from-blue-600 to-purple-600 text-white p-4 flex justify-between items-center cursor-pointer"
              onClick={toggleMinimize}
            >
              <div className="flex items-center space-x-2">
                <FaRobot size={20} />
                <h3 className="font-semibold">AuditPro AI</h3>
              </div>
              <FiChevronDown
                size={20}
                className={`transition-transform ${
                  isMinimized ? "rotate-180" : ""
                }`}
              />
            </div>

            {!isMinimized && (
              <>
                {/* Chat messages */}
                <div className="p-4 h-[calc(100%-180px)] overflow-y-auto">
                  {messages.map((message) => (
                    <motion.div
                      key={message.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className={`mb-4 flex ${
                        message.sender === "user"
                          ? "justify-end"
                          : "justify-start"
                      }`}
                    >
                      <div
                        className={`max-w-xs md:max-w-md rounded-lg p-3 ${
                          message.sender === "user"
                            ? "bg-blue-100 dark:bg-blue-900 text-gray-800 dark:text-white"
                            : "bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-white"
                        }`}
                      >
                        <p className="text-sm whitespace-pre-line">
                          {message.text}
                        </p>

                        {/* Display links if available */}
                        {message.links.length > 0 && (
                          <div className="mt-2 space-y-1">
                            {message.links.map((link, index) => (
                              <a
                                key={index}
                                href={link.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center text-xs text-blue-600 dark:text-blue-400 hover:underline"
                              >
                                {link.icon && (
                                  <span className="mr-1">{link.icon}</span>
                                )}
                                {link.title}
                                <FiExternalLink className="ml-1" size={12} />
                              </a>
                            ))}
                          </div>
                        )}

                        {/* Display action prompt if available */}
                        {message.action && (
                          <p className="text-sm italic mt-2 text-gray-600 dark:text-gray-300">
                            {message.action}
                          </p>
                        )}

                        <p className="text-xs text-gray-500 dark:text-gray-400 mt-1 text-right">
                          {formatTime(message.timestamp)}
                        </p>
                      </div>
                    </motion.div>
                  ))}

                  {/* Typing indicator */}
                  {isTyping && (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="flex justify-start mb-4"
                    >
                      <div className="bg-gray-100 dark:bg-gray-700 rounded-lg p-3">
                        <div className="flex space-x-1">
                          <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                          <div
                            className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"
                            style={{ animationDelay: "0.2s" }}
                          ></div>
                          <div
                            className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"
                            style={{ animationDelay: "0.4s" }}
                          ></div>
                        </div>
                      </div>
                    </motion.div>
                  )}

                  <div ref={messagesEndRef} />
                </div>

                {/* Suggestions */}
                {messages[messages.length - 1]?.suggestions?.length > 0 && (
                  <div className="px-4 py-2 border-t border-gray-200 dark:border-gray-700">
                    <div className="flex flex-wrap gap-2">
                      {messages[messages.length - 1].suggestions.map(
                        (suggestion, index) => (
                          <motion.button
                            key={index}
                            onClick={() => handleSuggestionClick(suggestion)}
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                            className="text-xs bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 text-gray-800 dark:text-white px-3 py-1 rounded-full"
                          >
                            {suggestion}
                          </motion.button>
                        )
                      )}
                    </div>
                  </div>
                )}

                {/* Input area */}
                <form
                  onSubmit={handleSendMessage}
                  className="p-4 border-t border-gray-200 dark:border-gray-700"
                >
                  <div className="flex items-center">
                    <input
                      ref={inputRef}
                      type="text"
                      value={inputValue}
                      onChange={(e) => setInputValue(e.target.value)}
                      placeholder="Ask about tax, compliance, or business..."
                      className="flex-1 border border-gray-300 dark:border-gray-600 rounded-l-full py-2 px-4 focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-white"
                      disabled={isTyping}
                    />
                    <button
                      type="submit"
                      disabled={!inputValue.trim() || isTyping}
                      className="bg-blue-600 hover:bg-blue-700 text-white rounded-r-full p-2 disabled:opacity-50"
                    >
                      <FiSend size={20} />
                    </button>
                  </div>
                </form>
              </>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Chatbot;
