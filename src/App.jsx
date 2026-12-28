

import "./App.css";
import { useState, useEffect } from "react";

import Sidebar from "./components/Sidebar";
import ChatWindow from "./components/ChatWindow";

function App() {
  const [selectedChat, setSelectedChat] = useState(null);

  const [messages, setMessages] = useState([]);

  const [chats, setChats] = useState([]);


  // Load chats
  useEffect(() => {
    fetch("http://localhost:5050/api/chats")
      .then((response) => response.json())
      .then((data) => setChats(data))
      .catch((error) => {
        console.error("Error loading chats:", error);
      });
  }, []);


  // Load messages whenever selected chat changes
  useEffect(() => {
    if (!selectedChat) {
      setMessages([]);
      return;
    }

    fetch(`http://localhost:5050/api/messages/${selectedChat.id}`)
      .then((response) => response.json())
      .then((data) => {
        setMessages(data);
      })
      .catch((error) => {
        console.error("Error loading messages:", error);
      });

  }, [selectedChat]);


  function selectChat(chat) {
    setSelectedChat(chat);
  }


  return (
    <div className="app">

      <div className="sidebar">
        <Sidebar
          chats={chats}
          onSelectChat={selectChat}
        />
      </div>


      <div className="chatwindow">
        <ChatWindow
          selectedChat={selectedChat}
          messages={messages}
          setMessages={setMessages}
        />
      </div>

    </div>
  );
}

export default App;