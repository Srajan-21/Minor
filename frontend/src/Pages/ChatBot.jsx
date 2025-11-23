import React, { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const ChatBot = () => {
  const navigate = useNavigate();
  const questions = [
    "What food have you eaten last?",
    "What quantity did you eat? (e.g., small portion, medium, large)",
    "How long has it been since you last ate? (e.g., 1 hour, 2 hours, etc.)",
    "On a scale of 1-10, how hungry are you right now?"
  ];

  const [messages, setMessages] = useState([
    { text: "Hello! I'm FoodBot. Let's assess your hunger and give you personalized food recommendations. " + questions[0], sender: 'bot' }
  ]);
  const [input, setInput] = useState('');
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState([]);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const getRecommendation = (answers) => {
    const [, , timeSince, hunger] = answers;
    const hungerNum = parseInt(hunger) || 5;
    const timeNum = parseInt(timeSince.split(' ')[0]) || 2;

    let recommendation = "";

    if (hungerNum >= 7) {
      if (timeNum >= 3) {
        recommendation = "You're quite hungry and it's been a while since your last meal. I recommend having a balanced meal with proteins, carbs, and veggies. Consider options like grilled chicken with rice and salad, or a hearty pasta dish.";
      } else {
        recommendation = "You're hungry but ate recently. Opt for a light snack like yogurt with fruits, or a smoothie to tide you over.";
      }
    } else if (hungerNum >= 4) {
      recommendation = "You're moderately hungry. A medium-sized meal or snack should suffice. Try a sandwich, salad, or some nuts and fruit.";
    } else {
      recommendation = "You're not very hungry. Stick to light options like a piece of fruit, herbal tea, or wait a bit before eating.";
    }

    return recommendation;
  };

  const handleSend = () => {
    if (input.trim()) {
      const userMessage = { text: input, sender: 'user' };
      setMessages(prev => [...prev, userMessage]);
      setAnswers(prev => [...prev, input]);
      setInput('');

      setTimeout(() => {
        if (currentQuestion < questions.length - 1) {
          const nextQ = currentQuestion + 1;
          setCurrentQuestion(nextQ);
          const botResponse = { text: questions[nextQ], sender: 'bot' };
          setMessages(prev => [...prev, botResponse]);
        } else {
          // All questions answered
          const recommendation = getRecommendation([...answers, input]);
          const botResponse = { text: `Thanks for your answers! Based on what you've told me:\n- Last food: ${answers[0]}\n- Quantity: ${answers[1]}\n- Time since: ${answers[2]}\n- Hunger level: ${input}/10\n\n${recommendation}`, sender: 'bot' };
          setMessages(prev => [...prev, botResponse]);
        }
      }, 1000);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleSend();
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 to-orange-200 flex flex-col">
      {/* Header */}
      <div className="bg-white shadow-md p-4 flex items-center">
        <button onClick={() => navigate('/')} className="mr-4 text-gray-600 hover:text-gray-800 text-xl">
          ←
        </button>
        <h1 className="text-2xl font-bold bg-gradient-to-r from-red-500 to-orange-500 bg-clip-text text-transparent">FoodBot</h1>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map((msg, index) => (
          <div key={index} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-xs lg:max-w-md px-4 py-2 rounded-lg font-medium leading-relaxed ${
              msg.sender === 'user'
                ? 'bg-gradient-to-r from-red-500 to-orange-500 text-white'
                : 'bg-white text-gray-800 shadow-md'
            }`}>
              {msg.text}
            </div>
          </div>
        ))}
        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <div className="bg-white p-4 border-t">
        <div className="flex gap-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Type your message..."
            className="flex-1 px-4 py-2 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-orange-500"
          />
          <button
            onClick={handleSend}
            className="px-6 py-2 bg-gradient-to-r from-red-500 to-orange-500 text-white font-semibold rounded-full hover:shadow-lg transition-all duration-300"
          >
            Send
          </button>
        </div>
      </div>
    </div>
  );
};

export default ChatBot;
