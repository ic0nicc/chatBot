import { useState} from 'react';
import { ChatInput } from './components/ChatInput';
import './App.css';
import { ChatMessages } from './components/ChatMessages';

 


function App() {
  const [chatMessages,setChatMessages]=useState([]);
  // const chatMessages=array[0];
  // const setChatMessages=array[1];        
  return (
    <div className="app-container">
      {chatMessages.length===0 &&
        <div className="welcome-msg-container"> 
        <p className="welcome-msg">Welcome to the Chatbot Project!</p>
        </div>
      }         
      <ChatMessages
        chatMessages={chatMessages}
      />
      <ChatInput
        setChatMessages={setChatMessages}
        chatMessages={chatMessages}
      />
    </div>
  );
}

export default App