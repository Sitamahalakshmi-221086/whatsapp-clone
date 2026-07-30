
function ChatItem({ chat, onSelectChat }) {
  return (
    <div onClick={() => onSelectChat(chat)}>
      <p>{chat.name}</p>
      <p>{chat.lastMessage}</p>
      <p>{chat.time}</p>
    </div>
  );
}

export default ChatItem;

