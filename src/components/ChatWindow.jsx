

import "./ChatWindow.css";
import { useState , useRef , useEffect } from "react";


function ChatWindow({selectedChat, messages, setMessages}) {

  const [text , setText] = useState("");

  const messageEndRef = useRef(null);

  const chatMessages = selectedChat
  ? messages.filter(
      (message) => message.chatId === selectedChat.id
    )
  : [];

useEffect(() => {
  messageEndRef.current?.scrollIntoView({
    behavior: "smooth"
  });
}, [chatMessages]);

if (!selectedChat) {

  return <h2> Select a chat to start messaging </h2>;

}

  function handleSendMessage(){

    if(text.trim() === ""){
      return;
    }
    
    const newMessage = {
      id : Date.now(),
      chatId : selectedChat.id,
      sender : "Me",
      text : text


    }


    setMessages((previousMessages) =>[
      ...previousMessages,newMessage
    ]);
    setText("")

  }
   

  

 return (
  
  <div className="chat-window">

    <div className="chat-header">
      <h2>{selectedChat.name}</h2>
    </div>

    <div className="messages-container">

      {
        chatMessages.map((message) => (
          <div
            key={message.id}
            className={message.sender === "Me" ? "send" : "receive"}
          >
            <p className="message-text">
              {message.sender}: {message.text}
            </p>
          </div>
        ))
      }

      <div ref={messageEndRef}></div>

    </div>

    <div className="message-input">

      <textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Enter" && !e.shiftKey) {
            e.preventDefault();
            handleSendMessage();
          }
        }}
      />

      <button onClick={handleSendMessage}>
        Send
      </button>

    </div>

  </div>
  

      
) 
}

export default ChatWindow;