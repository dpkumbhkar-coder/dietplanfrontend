const Button = ({ children, loading, type = "submit" }) => {
  return (
    <button
      type={type}
      disabled={loading}
      className="w-full py-3 bg-indigo-600 text-white font-bold rounded-lg
                 hover:bg-indigo-700 transition duration-200
                 disabled:opacity-50 disabled:cursor-not-allowed"
    >
      {loading ? "Please wait..." : children}
    </button>
  );
};

export default Button;
