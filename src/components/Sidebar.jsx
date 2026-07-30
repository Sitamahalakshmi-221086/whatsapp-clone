
import ChatItem from './ChatItem';
function Sidebar({chats,onSelectChat}) {
  return (
    <>
      {
        chats.map((chat) => (
          <ChatItem key = {chat.id} chat = {chat} onSelectChat = {onSelectChat}/>
        ))
        
      }
    </>
  );
}

export default Sidebar;
