
import "./ChatWindow.css";

import { useState, useRef, useEffect } from "react";

function ChatWindow({ selectedChat, messages, setMessages }) {
  const [text, setText] = useState("");
  const [showEmojiPicker, setShowEmojiPicker] = useState(false);
  const [selectedFile, setSelectedFile] = useState(null);
  const [sending, setSending] = useState(false);

  const messageEndRef = useRef(null);
  const fileInputRef = useRef(null);

  const chatMessages = selectedChat
    ? messages.filter((message) => message.chatId === selectedChat.id)
    : [];

  useEffect(() => {
    messageEndRef.current?.scrollIntoView({
      behavior: "smooth",
    });
  }, [chatMessages]);

  if (!selectedChat) {
    return ;
  }

  const emojis = [
    "😁",
    "😍",
    "🤑",

    "😭",
    "😥",
    "😘",
    "💕",
    "😎",
    "🤗",
    "🙄",
    "😔",
  ];

  function handleEmojiSelect(emoji) {
    setText((previousText) => previousText + emoji);
    setShowEmojiPicker(false);
  }

  // ==========================================
  // SEND MESSAGE TO BACKEND
  // ==========================================
  async function handleSendMessage() {
  const trimmed = text.trim();

  if (trimmed === "") {
    return;
  }

  if (sending) {
    return;
  }

  setSending(true);

  try {
    const response = await fetch(
      "http://localhost:5050/api/messages",
      {
        method: "POST",

        headers: {
          "Content-Type": "application/json",
        },

        body: JSON.stringify({
          chatId: selectedChat.id,
          text: trimmed,
        }),
      }
    );

    const data = await response.json();

    if (!response.ok) {
      console.error("Server error:", data);
      return;
    }

    console.log("Message received from backend:", data);

    // MongoDB-created message comes back here
    setMessages((previousMessages) => [
      ...previousMessages,
      data,
    ]);

    setText("");

  } catch (error) {
    console.error("Error sending message:", error);
  } finally {
    setSending(false);
  }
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

        {chatMessages.map((message) => (

          <div
            key={message._id}
            className={
              message.sender === "Me"
                ? "send"
                : "receive"
            }
          >

            <div className="message-content">

              <span className="message-text">
                {message.text}
              </span>

              <span className="message-time">
                
                {new Date(message.createdAt).toLocaleTimeString([], {
                  hour: "2-digit",
                  minute: "2-digit",
                })}
              </span>

              {message.sender === "Me" && (

                <span
                  className={
                    message.status === "read"
                      ? "message-status read"
                      : "message-status"
                  }
                >

                  {message.status === "sent" && "✓"}

                  {message.status === "delivered" && "✓✓"}

                  {message.status === "read" && "✓✓"}

                </span>

              )}

            </div>

          </div>

        ))}

        <div ref={messageEndRef}></div>

      </div>


      {selectedFile &&
        selectedFile.type.startsWith("image/") && (

          <div className="file-preview">

            <img
              src={URL.createObjectURL(selectedFile)}
              alt={selectedFile.name}
            />

            <button
              type="button"
              className="remove-file"
              onClick={() => setSelectedFile(null)}
            >
              ❌
            </button>

          </div>

        )}


      <div className="message-input">

        <button
          type="button"
          className="emoji-button"
          onClick={() =>
            setShowEmojiPicker(
              (previousState) => !previousState
            )
          }
        >
          😊
        </button>


        {showEmojiPicker && (

          <div className="emoji-picker">

            {emojis.map((emoji) => (

              <button
                key={emoji}
                type="button"
                onClick={() =>
                  handleEmojiSelect(emoji)
                }
              >
                {emoji}
              </button>

            ))}

          </div>

        )}


        <button
          type="button"
          className="attach-button"
          onClick={() =>
            fileInputRef.current.click()
          }
        >
          📎
        </button>


        <input
          type="file"
          ref={fileInputRef}
          style={{ display: "none" }}
          onChange={(e) => {

            const file = e.target.files[0];

            if (!file) {
              return;
            }

            setSelectedFile(file);

          }}
        />


        <textarea
          value={text}
          onChange={(e) =>
            setText(e.target.value)
          }
          onKeyDown={(e) => {

            if (
              e.key === "Enter" &&
              !e.shiftKey
            ) {
              e.preventDefault();
              handleSendMessage();
            }

          }}
          placeholder="Type a message"
        />


        {text.trim() === "" ? (
          <button className="mic-button">🎤</button>
        ) : (
          <button
            className="send-button"
            onClick={handleSendMessage}
            disabled={sending}
          >
            {sending ? "..." : "➤"}
          </button>
        )}

      </div>

    </div>
  );
}

export default ChatWindow;

