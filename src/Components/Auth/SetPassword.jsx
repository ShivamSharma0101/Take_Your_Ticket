import { useEffect, useState } from "react";
import ApiService from "../../Service/ApiService";
import { useLocation, useNavigate } from "react-router-dom";
import SuccessFailAlert from "../common/SuccessFailAlert";

export default function SetPassword() {
  const location = useLocation();
  const [isAllowed, setIsAllowed] = useState(false);
  const userId = location.state?.userId;

  const navigate = useNavigate();
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");

  useEffect (() => {
    if(!userId){
      navigate("/", {replace: true});
    } else {
      setIsAllowed(true);
    }
  },[location, navigate]);
  
  if(!isAllowed){
    return null;
  }

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (password.length < 6) {
      SuccessFailAlert("error", "Please enter the complete OTP");
      return;
    }

    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      setTimeout(() => setError(""), 5000);
      return;
    }

    try {
      const response = await ApiService.setPassword(userId, password);
      console.log(response.data);

      if (response?.Status === 200) {
        // setSuccessMessage(response?.Message || "Password reset successfully.");
        SuccessFailAlert("success", response?.Message || "Password reset successfully.");
        navigate("/login");
      }
    } catch (error) {
    //   setError(error.response?.data?.message || error.message);
      SuccessFailAlert("error", error.response?.data?.message || error.message);
      setTimeout(() => setError(""), 5000);
    }
  };

  return (
    <section className="bg-transparent min-h-screen flex items-center justify-center">
      <div className="max-w-md bg-transparent backdrop-blur-sm border border-white rounded-lg shadow-md p-8">
        <h1 className="text-2xl font-serif font-bold text-white text-center mb-6">
          Reset Password
        </h1>
        <p className="text-white-400 text-center mb-4">
          Enter your new password below
        </p>

        {error && <p className="text-red-500 text-center mb-4">{error}</p>}
        {/* {successMessage && <p className="text-white text-center mb-4">{successMessage}</p>} */}

        <form onSubmit={handleSubmit} className="space-y-6">
          <input
            type="password"
            placeholder="New Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full p-2 text-white bg-gray-700 border border-gray-600 rounded-lg focus:ring-purple-500 focus:border-purple-500"
          />

          <input
            type="password"
            placeholder="Confirm Password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            className="w-full p-2 text-white bg-gray-700 border border-gray-600 rounded-lg focus:ring-purple-500 focus:border-purple-500"
          />

          <button
            type="submit"
            className="w-full bg-purple-600 hover:bg-purple-700 text-white font-medium py-2 rounded-lg"
          >
            Reset Password
          </button>
        </form>
      </div>
    </section>
  );
}
