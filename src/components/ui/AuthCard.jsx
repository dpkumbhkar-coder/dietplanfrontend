const AuthCard = ({ title, children }) => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-100 to-indigo-200 px-4">
      <div className="bg-white p-8 rounded-2xl shadow-xl w-full max-w-md space-y-6">
        <h2 className="text-2xl font-bold text-gray-800 text-center">
          {title}
        </h2>
        {children}
      </div>
    </div>
  );
};

export default AuthCard;
