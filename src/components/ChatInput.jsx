import { useState } from 'react';
import {Chatbot} from 'supersimpledev';

export function ChatInput({chatMessages,setChatMessages}){
    const [inputText,setInputText]=useState('');

    function saveInputText(event){
      setInputText(event.target.value);//inputText e store hye gelo.
    }
    function sendMessage(){
      const newChatMessages=([
        ...chatMessages,
        {
          message:inputText,
          sender:'user',
          id:crypto.randomUUID()
        }
      ]);
      setChatMessages(newChatMessages);
      
      const response=Chatbot.getResponse(inputText);
      setChatMessages([
        ...newChatMessages,
        {
          message:response,
          sender:'robot',
          id:crypto.randomUUID()
        }
      ]);
      setInputText('');
    }
    function resetMessages(){
      setChatMessages([]);
    }
    return (
      <div className="chat-input-container">
        <input 
          placeholder="Send a message to Chatbot"
            size="30"
            onChange={saveInputText}
            value={inputText}
            className="chat-input"
          >
        </input>
        <button 
          onClick={sendMessage}
          className="send-button"  
        >Send</button>
        <button
          onClick={resetMessages}
          className="reset-button"
        >Reset</button>
      </div> 
    );
}