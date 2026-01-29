const Input = ({
  label,
  type = "text",
  value,
  onChange,
  placeholder,
  name,
  required = false
}) => {
  return (
    <div>
      {label && (
        <label className="block text-gray-700 font-medium mb-2">
          {label}
        </label>
      )}

      <input
        type={type}
        name={name}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        required={required}
        className="w-full px-4 py-3 border border-gray-300 rounded-lg
                   focus:outline-none focus:ring-2 focus:ring-indigo-500 transition"
      />
    </div>
  );
};

export default Input;
