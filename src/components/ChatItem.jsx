function ChatItem({ chat, onSelectChat }) {
  if (!chat) {
    return null;
  }

  return (
    <div
      className="chat-item"
      onClick={() => onSelectChat(chat)}
    >
      <div className="profile-pic">{chat.name?.charAt(0) || "?"}</div>

      <div className="chat-info">
        <div className="chat-name">
          <span>{chat.name}</span>
          <span className="chat-time">{chat.time}</span>
        </div>

        <div className="chat-preview">
          <span className="last-message">{chat.lastMessage}</span>

          {chat.unreadCount > 0 && (
            <span className="unread-count">{chat.unreadCount}</span>
          )}
        </div>
      </div>
    </div>
  );
}

export default ChatItem;

