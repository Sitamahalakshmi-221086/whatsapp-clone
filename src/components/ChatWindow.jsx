

import "./ChatWindow.css";
import { useState , useRef , useEffect } from "react";


function ChatWindow({selectedChat, messages, setMessages}) {

  const [text , setText] = useState("");

  const messageEndRef = useRef(null);
  const fileInputRef = useRef(null);
  const [ showEmojiPicker , setShowEmojiPicker] = useState(false);

  const [selectedFile , setSelectedFile] = useState(null);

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

const emojis = ["😁","😍","🤑","😭","😥","😘","💕","😎","🤗","🙄","😔"];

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

  function handleEmojiSelect(emoji) {
    setText((previousText) => previousText + emoji);
    setShowEmojiPicker(false);
  }
   
  
  

 return (

  
  <div className="chat-window">
    <div className="chat-header">

    <div className="chat-user">

    <div className="profile-pic">
      {selectedChat.name.charAt(0)}
    </div>

    <div className="user-info">
      <h2>{selectedChat.name}</h2>
      <span>online</span>
    </div>

  </div>

  <div className="chat-actions">
    <button>🔍</button>
    <button>📞</button>
    <button>🎥</button>
  </div>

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
    {
    selectedFile && selectedFile.type.startsWith('image/') && (
      <div className = "file-preview">
        <img src = {URL.createObjectURL(selectedFile)}
        alt = {selectedFile.name}/>

        <button type = "button"
        className = "remove-file"
        onClick={() => setSelectedFile(null)}
        >
         ❌
        </button>
      </div>
    )
  }
  
    <div className="message-input">
    

    <button
      type="button"
      className="emoji-button"
      onClick={() => setShowEmojiPicker((previousState) => !previousState)}
    >
      😊
    </button>
    {showEmojiPicker && (
      <div className="emoji-picker">
        {emojis.map((emoji) => (
          <button
            key={emoji}
            type="button"
            onClick={() => handleEmojiSelect(emoji)}
          >
            {emoji}
          </button>
        ))}
      </div>
    )}

    <button type = "button"
    className="attach-button"
    onClick={() => fileInputRef.current.click()}
    >
    📎
    </button>

    <input
      type = "file"
      ref = {fileInputRef}
      style = {{display : "none"}}
      onChange = {(e) =>{
        const file =  e.target.files[0];

        if(!file){
          return;
        }
        setSelectedFile(file);



      }}
      />

  <textarea
    value={text}
    onChange={(e) => setText(e.target.value)}
    onKeyDown={(e) => {
      if (e.key === "Enter" && !e.shiftKey) {
        e.preventDefault();
        handleSendMessage();
      }
    }}
    placeholder="Type a message"
    />
    {
    text.trim() === "" ? (
    <button className="mic-button">
      🎤
    </button>
    ) : (
    <button
      className="send-button"
      onClick={handleSendMessage}
    >
      ➤
    </button>
    )
   }
   

   </div>

    

  </div>
  

      
) 
}

export default ChatWindow;