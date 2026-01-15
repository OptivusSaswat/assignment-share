// NodeTextAreaField.js

import { useEffect, useRef } from 'react';

export const NodeTextAreaField = ({
  label,
  value,
  onChange,
  placeholder = '',
  className = '',
  minRows = 2,
  maxRows = 10
}) => {
  const textareaRef = useRef(null);
 
  // in the problem statement i was required to have auto adjusting space according to the user input
  useEffect(() => {
    const textarea = textareaRef.current;
    if (textarea) {
      textarea.style.height = 'auto';

      const newHeight = Math.min(
        Math.max(textarea.scrollHeight, minRows * 24), 
        maxRows * 24 
      );

      textarea.style.height = `${newHeight}px`;
    }
  }, [value, minRows, maxRows]);

  return (
    <div className={`flex flex-col gap-1.5 ${className}`}>
      <label className="text-xs font-medium text-gray-700">
        {label}
      </label>
      <textarea
        ref={textareaRef}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className="flex w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm shadow-sm transition-colors placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent disabled:cursor-not-allowed disabled:opacity-50 resize-none overflow-hidden"
        rows={minRows}
      />
    </div>
  );
};
