// NodeTextField.js

export const NodeTextField = ({
  label,
  value,
  onChange,
  type = 'text',
  placeholder = '',
  className = ''
}) => {
  return (
    <div className={`flex flex-col gap-1.5 ${className}`}>
      <label className="text-xs font-medium text-gray-700">
        {label}
      </label>
      <input
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className="flex h-9 w-full rounded-md border border-gray-200 bg-white px-3 py-2 text-sm shadow-sm transition-all hover:border-gray-300 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-1 disabled:cursor-not-allowed disabled:opacity-50"
      />
    </div>
  );
};
