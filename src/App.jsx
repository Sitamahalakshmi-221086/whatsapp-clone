       
import './App.css';
import { useState } from "react";
import { listOfChats } from './data/chats';
import { listOfMessages } from './data/messages';
import Sidebar from './components/Sidebar';
import ChatWindow from './components/ChatWindow';

function App() {

  const [selectedChat, setSelectedChat] = useState(null);

  const [messages, setMessages] = useState(listOfMessages);

  function selectChat(chat) {
    setSelectedChat(chat);
  }

  return (
    <div className="container">

      <div className="sidebar">
        <Sidebar
          chats={listOfChats}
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