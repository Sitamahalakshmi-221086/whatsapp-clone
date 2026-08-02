import "./Sidebar.css";
import { useState } from "react";
import ChatItem from "./ChatItem";

function Sidebar({ chats, onSelectChat }) {
  const [searchText, setSearchText] = useState("");

  const filteredChats = chats.filter((chat) =>
    chat.name.toLowerCase().includes(searchText.toLowerCase())
  );

  return (
    <div className="sidebar">
      <div className="sidebar-header">
        <div className="sidebar-profile">👤</div>

        <div className="sidebar-actions">
          <button>💬</button>
          <button>⋮</button>
        </div>
      </div>

      <div className="search-container">
        <input
          type="text"
          placeholder="Search or start new chat"
          value={searchText}
          onChange={(e) => setSearchText(e.target.value)}
        />
      </div>

      <div className="chat-list">
        {filteredChats.map((chat) => (
          <ChatItem
            key={chat.id}
            chat={chat}
            onSelectChat={onSelectChat}
          />
        ))}
      </div>
    </div>
  );
}

export default Sidebar;