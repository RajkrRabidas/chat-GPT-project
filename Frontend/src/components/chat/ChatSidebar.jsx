import React from 'react';
import './ChatSidebar.css';
import { useDispatch } from 'react-redux';
import axios from 'axios';
import Cookies from 'js-cookie';
import { logoutUser } from '../../store/chatSlice.js';
import { useNavigate } from 'react-router-dom';


const ChatSidebar = ({ chats, activeChatId, onSelectChat, onNewChat, open }) => {
  const dispatch = useDispatch();
  const navigator = useNavigate();

  const logout = async () => {
    console.log('Logging out...');
    try {
      await axios.post('http://localhost:3000/api/auth/logout', {}, { withCredentials: true });
    } catch (err) {
      // still proceed with client-side cleanup even if server call fails
      console.error('Logout request failed:', err?.message || err);
    }
    Cookies.remove('token');
    navigator('/login');
    dispatch(logoutUser());
  };

  return (
    <aside className={"chat-sidebar " + (open ? 'open' : '')} aria-label="Previous chats">
      <div className="sidebar-header">
        <h2>My Chats</h2>
      </div>
      <nav className="chat-list" aria-live="polite">
        <button className="small-btn" onClick={onNewChat}><i class="ri-edit-2-fill"></i> New chat</button>
        {chats.map((c, idx) => {
          const key = c.id ?? c._id ?? `chat-${idx}`;
          const isActive = (c.id ?? c._id) === activeChatId;
          return (
            <button
              key={key}
              className={"chat-list-item " + (isActive ? 'active' : '')}
              onClick={() => onSelectChat(c.id ?? c._id)}
            >
              <span className="title-line">{c.title}</span>
            </button>
          );
        })}
        {chats.length === 0 && <p className="empty-hint">No chats yet.</p>}
      </nav>

      <div className="sidebar-footer">
        <button className="profile-btn" onClick={() => { /* Handle settings */ }}>
          R
        </button>
        <button className="small-btn logout-btn" onClick={logout}>
          <i className="ri-logout-box-r-line" aria-hidden="true"></i> Logout
        </button>
      </div>
    </aside>
  );
};

export default ChatSidebar;
