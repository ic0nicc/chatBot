import {useRef,useEffect } from 'react';
import { ChatMessage } from './ChatMessage';

export function ChatMessages({chatMessages}){
  const chatMessagesRef=useRef(null);
  useEffect(()=>{
    const chatMessagesElement=chatMessagesRef.current;
    if(chatMessagesElement){
      chatMessagesElement.scrollTop=chatMessagesElement.scrollHeight;
    }

  },[chatMessages]);
  
  
  return(
    <div className="chat-message-container" ref={chatMessagesRef}>
      {             
        chatMessages.map((ChatMessageObject)=>{
        return(
        <ChatMessage
          message= {ChatMessageObject.message} sender= {ChatMessageObject.sender} id={ChatMessageObject.id}
        />
        );         
        })
      }
    </div>
  );
}