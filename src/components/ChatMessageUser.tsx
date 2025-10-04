interface ChatMessageUserProps {
  message: string;
  timestamp: Date;
  avatar?: string;
}

export function ChatMessageUser({
  message,
  timestamp,
  avatar,
}: ChatMessageUserProps) {
  const formatTime = (date: Date) => {
    return date.toLocaleTimeString("en-US", {
      hour: "numeric",
      minute: "2-digit",
      hour12: true,
    });
  };

  return (
    <div className="flex justify-end mb-4">
      <div className="max-w-xs lg:max-w-md">
        <div className="bg-[#006239] text-white rounded-2xl rounded-br-md px-4 py-3">
          <p className="text-sm">{message}</p>
        </div>
        <div className="flex items-center justify-end mt-1 space-x-2">
          <span className="text-xs text-slate-400">
            {formatTime(timestamp)}
          </span>
          <div className="w-4 h-4 rounded-full bg-slate-600 flex items-center justify-center flex-shrink-0">
            {avatar ? (
              <img
                src={avatar}
                alt="User"
                className="w-full h-full rounded-full object-cover"
              />
            ) : (
              <span className="text-xs text-white font-medium">U</span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
