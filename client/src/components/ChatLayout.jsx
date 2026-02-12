import React from "react";

// Basic static chat UI layout (no realtime)
const ChatLayout = () => {
  return (
    <div className="card p-4 h-72 flex flex-col">
      <div className="flex justify-between items-center mb-2 text-sm">
        <span className="font-semibold text-slate-800">Conversation</span>
        <span className="text-xs text-slate-400">No real-time chat implemented</span>
      </div>
      <div className="flex-1 border border-slate-200 rounded-md p-2 overflow-y-auto text-xs space-y-2 bg-slate-50">
        <div className="flex justify-start">
          <div className="max-w-[70%] rounded-lg bg-white border border-slate-200 px-2 py-1">
            Hi, thanks for accepting my interest. Looking forward to knowing you better.
          </div>
        </div>
        <div className="flex justify-end">
          <div className="max-w-[70%] rounded-lg bg-primary-600 text-white px-2 py-1">
            Thank you! Same here. Let&apos;s connect and talk further.
          </div>
        </div>
      </div>
      <div className="mt-2 flex gap-2">
        <input
          disabled
          className="input flex-1 text-xs"
          placeholder="Type a message (demo only, not functional)..."
        />
        <button
          type="button"
          disabled
          className="btn-primary text-xs px-3 py-1.5 disabled:opacity-60"
        >
          Send
        </button>
      </div>
    </div>
  );
};

export default ChatLayout;

