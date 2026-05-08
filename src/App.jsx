import { useEffect, useState } from "react";
import axios from "axios";
import "./App.css";

function App() {
  const [message, setMessage] = useState("");
  const [chat, setChat] = useState([]);
  const [typing, setTyping] = useState(false);
  const [dark, setDark] = useState(false);

  // Load chat from storage
  useEffect(() => {
    const saved = localStorage.getItem("chat");
    if (saved) setChat(JSON.parse(saved));
  }, []);

  // Save chat
  useEffect(() => {
    localStorage.setItem("chat", JSON.stringify(chat));
  }, [chat]);

  const sendMessage = async (text) => {
    const msgText = text || message;
    if (!msgText.trim()) return;

    const userMsg = { type: "user", text: msgText };
    setChat((prev) => [...prev, userMsg]);

    setMessage("");
    setTyping(true);

    try {
      const res = await axios.post("http://localhost:5000/chat", {
        message: msgText,
      });

      const botMsg = { type: "bot", text: res.data.reply };

      setTimeout(() => {
        setChat((prev) => [...prev, botMsg]);
        setTyping(false);
      }, 800); // typing delay
    } catch (err) {
      setTyping(false);
      setChat((prev) => [
        ...prev,
        { type: "bot", text: "Server error. Try again." },
      ]);
    }
  };

  const faq = [
    "How to login",
    "How to join auction",
    "How to add airlines",
  ];

  return (
    <div className={dark ? "container dark" : "container"}>
      
      {/* Sidebar */}
      <div className="sidebar">
        <h3>Quick Help</h3>
        {faq.map((q, i) => (
          <button key={i} onClick={() => sendMessage(q)}>
            {q}
          </button>
        ))}

        <button onClick={() => setDark(!dark)}>
          Toggle {dark ? "Light" : "Dark"} Mode
        </button>
      </div>

      {/* Chat area */}
      <div className="chatSection">
        <div className="header">🤖 Ajanta Vendor AI</div>

        <div className="chatBox">
          {chat.map((c, i) => (
            <div key={i} className={c.type}>
              {c.text}
            </div>
          ))}

          {typing && (
            <div className="bot typing">
              AI is typing...
            </div>
          )}
        </div>

        <div className="inputBox">
          <input
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Ask something..."
          />
          <button onClick={() => sendMessage()}>Send</button>
        </div>
      </div>
    </div>
  );
}

export default App;