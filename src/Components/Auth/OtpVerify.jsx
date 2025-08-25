import { useEffect, useState } from "react";
import ApiService from "../../Service/ApiService";
import { useLocation, useNavigate } from "react-router-dom";
import SuccessFailAlert from "../common/SuccessFailAlert";

export default function VerifyOtp() {

    const location = useLocation();
    const email = location.state?.email;
    const userId = location .state?.userId;
    const[isAllowed, setIsAllowed] = useState(false);

    const navigate = useNavigate();
    const [error, setError] = useState("");
    
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);

  useEffect(() => {
    if(!userId && !email) {
      navigate("/", {replace: true});
    } else {
      setIsAllowed(true);
    }
  },[location, navigate]);

  if(!isAllowed){
    return null;
  }

  const handleChange = (index, value) => {
    if (!/^\d?$/.test(value)) return; // Allow only numbers
    let newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    if (value && index < 5) {
      document.getElementById(`otp-${index + 1}`).focus();
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const fullOtp = otp.join("");
    if (fullOtp.length !== 6) {
    // setError("Please enter the complete OTP");
      SuccessFailAlert("error", "Please enter the complete OTP");
      setTimeout(() => setError(""), 5000);
      return;
    }

    try {
      const response = await ApiService.verifyOtp(fullOtp , userId);
      console.log(response.data);

      if(response?.Status === 200) {
        // setSuccessMessage(response?.Message || 'OTP verified.');
        SuccessFailAlert("success", response?.Message || 'OTP verified.')
        navigate("/SetPassword", {
            state: {
                userId
            }
        });
      }
    } catch (error) {
    //   setError(error.response?.data?.message || error.message);
      SuccessFailAlert("error", error.response?.data?.message || error.message);
      setTimeout(() => setError(""), 5000);
    }
  };

  return (
    <section className="bg-transparent min-h-screen flex items-center justify-center">
      <div className="bg-transparent backdrop-blur-sm border border-white max-w-md rounded-lg shadow-md p-8">
        <h1 className="text-2xl font-serif font-bold text-white text-center mb-6">
          Email Verification
        </h1>
        <p className="font-sans font-boldtext-gray-400 text-center mb-4">
          We have sent a code to your email{" "}
          <span className="font-sans font-medium text-purple-400">{email}</span>
        </p>

        {/* {error && <p className="ext-red-500 text-center mb-4">{error}</p>}
        {successMessage && <p className="ext-white-500 text-center mb-4">{successMessage}</p>} */}

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="flex justify-center space-x-3">
            {otp.map((digit, index) => (
              <input
                key={index}
                id={`otp-${index}`}
                type="text"
                value={digit}
                maxLength="1"
                onChange={(e) => handleChange(index, e.target.value)}
                className="w-12 h-12 text-center text-lg text-white bg-gray-700 border border-gray-600 rounded-lg focus:ring-purple-500 focus:border-purple-500"
              />
            ))}
          </div>

          <button
            type="submit"
            className="w-full bg-purple-600 hover:bg-purple-700 text-white font-medium py-2 rounded-lg"
          >
            Verify Account
          </button>

          <p className="text-center text-gray-400">
            Didn't receive the code?{" "}
            <a href="#" className="text-purple-400 hover:underline">
              Resend
            </a>
          </p>
        </form>
      </div>
    </section>
  );
}
