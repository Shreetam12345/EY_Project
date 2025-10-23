import React, { useState } from "react";

const LoginSignupPage = () => {
  const [isLogin, setIsLogin] = useState(true);

  return (
    <div className="flex justify-center items-center h-screen bg-gray-100">
      <div className="bg-white p-8 rounded-lg shadow-md w-96">
        <h2 className="text-2xl font-bold text-center mb-4">
          {isLogin ? "Login" : "Sign Up"}
        </h2>

        <form className="space-y-3">
          {!isLogin && (
            <input type="text" placeholder="Name" className="border p-2 w-full rounded" />
          )}
          <input type="email" placeholder="Email" className="border p-2 w-full rounded" />
          <input type="password" placeholder="Password" className="border p-2 w-full rounded" />

          <button className="bg-blue-600 text-white w-full py-2 rounded">
            {isLogin ? "Login" : "Sign Up"}
          </button>
        </form>

        <div className="text-center mt-4">
          <p>
            {isLogin ? "New user?" : "Already have an account?"}{" "}
            <button
              onClick={() => setIsLogin(!isLogin)}
              className="text-blue-600 font-semibold"
            >
              {isLogin ? "Sign Up" : "Login"}
            </button>
          </p>
        </div>

        <div className="mt-4 text-center">
          <button className="bg-red-500 text-white px-4 py-2 rounded w-full">
            Continue with Google
          </button>
        </div>
      </div>
    </div>
  );
};

export default LoginSignupPage;
