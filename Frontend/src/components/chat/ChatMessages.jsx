import React, { useEffect, useRef } from "react";
import "./ChatMessages.css";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import rehypeSanitize from "rehype-sanitize";
import rehypeHighlight from "rehype-highlight"; // for code highlighting
import "highlight.js/styles/monokai.css"; // choose any theme

const ChatMessages = ({ messages, isSending }) => {
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages.length, isSending]);

  return (
    <div className="messages" aria-live="polite">
      {messages.map((m, index) => (
        <div key={index} className={`msg msg-${m.type}`}>
          {/* Role Label */}
          <div className="msg-role" aria-hidden="true">
            {m.type === "user" ? "You" : "AI"}
          </div>

          {/* Message Bubble */}
          <div className="msg-bubble">
            {m.type === "ai" ? (
              <ReactMarkdown
                remarkPlugins={[remarkGfm]}
                rehypePlugins={[rehypeSanitize, rehypeHighlight]}
                components={{
                  a: ({ node, ...props }) => (
                    <a
                      {...props}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-blue-500 underline"
                    />
                  ),
                  code: ({ inline, className, children, ...props }) => {
                    return !inline ? (
                      <pre className="bg-gray-900 text-white p-2 rounded-md overflow-x-auto">
                        <code className={className} {...props}>
                          {children}
                        </code>
                      </pre>
                    ) : (
                      <code className="bg-gray-200 px-1 rounded" {...props}>
                        {children}
                      </code>
                    );
                  },
                }}
              >
                {m.content}
              </ReactMarkdown>
            ) : (
              m.content
            )}
          </div>

          {/* Action Buttons */}
          <div className="msg-actions" role="group" aria-label="Message actions">
            <button
              type="button"
              aria-label="Copy message"
              onClick={() => navigator.clipboard.writeText(m.content)}
            >
              📋
            </button>
          </div>
        </div>
      ))}

      {/* AI Typing Indicator */}
      {isSending && (
        <div className="msg msg-ai pending">
          <div className="msg-role" aria-hidden="true">
            AI
          </div>
          <div className="msg-bubble typing-dots" aria-label="AI is typing">
            <span />
            <span />
            <span />
          </div>
        </div>
      )}

      <div ref={bottomRef} />
    </div>
  );
};

export default ChatMessages;
