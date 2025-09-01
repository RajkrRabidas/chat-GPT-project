import React, { useCallback, useEffect, useState } from "react";
import { io } from "socket.io-client";
import ChatMobileBar from "../components/chat/ChatMobileBar.jsx";
import ChatSidebar from "../components/chat/ChatSidebar.jsx";
import ChatMessages from "../components/chat/ChatMessages.jsx";
import ChatComposer from "../components/chat/ChatComposer.jsx";
import "../components/chat/ChatLayout.css";
import { fakeAIReply } from "../components/chat/aiClient.js";
import { useDispatch, useSelector } from "react-redux";
import ReactMarkdown from "react-markdown";
import axios from "axios";
import {
  ensureInitialChat,
  startNewChat,
  selectChat,
  setInput,
  sendingStarted,
  sendingFinished,
  addUserMessage,
  addAIMessage,
  setChats,
  logoutUser
} from "../store/chatSlice.js";

const Home = () => {
  const dispatch = useDispatch();
  const chats = useSelector((state) => state.chat.chats);
  const activeChatId = useSelector((state) => state.chat.activeChatId);
  const input = useSelector((state) => state.chat.input);
  const isSending = useSelector((state) => state.chat.isSending);
  const [sidebarOpen, setSidebarOpen] = React.useState(false);
  const [socket, setSocket] = useState(null);

  const activeChat = chats.find((c) => c.id === activeChatId) || null;

  const [messages, setMessages] = useState([]);
  const activeChatIdRef = React.useRef(activeChatId);
  // keep ref in sync so socket handlers don't close over a stale value
  useEffect(() => { activeChatIdRef.current = activeChatId; }, [activeChatId]);

  const handleNewChat = async () => {
    // Prompt user for title of new chat, fallback to 'New Chat'
    let title = window.prompt("Enter a title for the new chat:", "");
    if (title) title = title.trim();
    if (!title) return;

    const response = await axios.post(
      "https://chat-gpt-64yc.onrender.com/api/chat/",
      {
        title,
      },
      { withCredentials: true }
    );

  console.log(response.data);
  // Try to extract the new chat id robustly from the response
  const newChat = response.data.chat || response.data;
  const newId = newChat.id ?? newChat._id ?? response.data._id;

  // add the chat to the store and select it
  // ensure reducer receives explicit {id, title} so it doesn't drop server _id
  dispatch(startNewChat({ id: newId, title: newChat.title || newChat.name || 'New Chat' }));
  dispatch(selectChat(newId));

  // clear UI messages and fetch (likely empty) messages for the new chat
  setMessages([]);
  await getMessages(newId);

  setSidebarOpen(false);
  };

  // Ensure at least one chat exists initially
  useEffect(() => {
    axios
      .get("https://chat-gpt-64yc.onrender.com/api/chat/", { withCredentials: true })
      .then((response) => {
        dispatch(setChats(response.data.chats.reverse()));
      });

    const tempSocket = io("https://chat-gpt-64yc.onrender.com", { withCredentials: true });
    tempSocket.on("ai-response", (messagePayload) => {
      console.log("Socket connected", messagePayload);
      // only append AI message to the currently selected chat in the UI
      if (messagePayload.chat !== activeChatIdRef.current) {
        // message belongs to another chat; mark sending finished and ignore for this view
        dispatch(sendingFinished());
        return;
      }
      setMessages((prevMessages) => [
        ...prevMessages,
        {
          type: "ai",
          content: messagePayload.content,
        },
      ]);
      dispatch(sendingFinished());
    });
    tempSocket.on('ai-error', (err) => {
      console.error('Received ai-error from server:', err);
      // show a user-visible notification (simple alert for now)
      try { window.alert('Server error: ' + (err?.error || 'Unknown error')); } catch {}
    });
    setSocket(tempSocket);
  }, []);

  const sendMessage = async () => {
    const trimmed = input.trim();
    if (!trimmed || !activeChatId || isSending) return;
    dispatch(sendingStarted());

setMessages((prevMessages) => [...prevMessages,{
  type: "user",
  content: trimmed,
}]);

dispatch(setInput(""))

    socket.emit("ai-message", {
      chat: activeChatId,
      content: trimmed,
    });
  };

  const getMessages = async (chatId) => {
    const response = await axios.get(
      `https://chat-gpt-64yc.onrender.com/api/chat/messages/${chatId}`,
      { withCredentials: true }
    );
    // console.log(response.data);
    setMessages(response.data.messages.map(mag =>{
      return {
        type: mag.role === "user" ? "user" : "ai",
        content: mag.content
      };
    }));
  };



  return (
    <div className="chat-layout minimal">
      <ChatMobileBar
        onToggleSidebar={() => setSidebarOpen((o) => !o)}
        // onNewChat={handleNewChat}
      />
      <ChatSidebar
        chats={chats}
        activeChatId={activeChatId}
        onSelectChat={(id) => {
          dispatch(selectChat(id));
          setSidebarOpen(false);
          getMessages(id);
          console.log("Selected chat:", id);
        }}
        onNewChat={handleNewChat}
        open={sidebarOpen}
      />
      <main className="chat-main" role="main">
        {messages.length === 0 && (
        <div className="chat-welcome" aria-hidden="true">
          <div className="chip">Early Preview</div>
          <h1>ChatGPT Clone</h1>
          <p>Ask anything. Paste text, brainstorm ideas, or get quick explanations. Your chats stay in the sidebar so you can pick up where you left off.</p>
        </div>
      )}
        <ChatMessages messages={messages} isSending={isSending} />
        <ChatComposer
          input={input}
          setInput={(v) => dispatch(setInput(v))}
          onSend={sendMessage}
          isSending={isSending}
        />
      </main>
      {sidebarOpen && (
        <button
          className="sidebar-backdrop"
          aria-label="Close sidebar"
          onClick={() => setSidebarOpen(false)}
        />
      )}


    </div>
  );
};

export default Home;
