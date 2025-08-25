import { useState } from "react";
import ApiService from "../../Service/ApiService";
import { useNavigate } from "react-router-dom";
import { errorhandler } from "../../erroHandler";
import SuccessFailAlert from "../common/SuccessFailAlert";

export default function Signup() {

  const navigate = useNavigate();
  const [error, setError] = useState("");

  const [formData,  setFormData] = useState({
    name: '',
    email: '',
    mobileNumber: '',
    city: ''
  });

  const handleInputChange = (e) => {
    const {name, value} = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const validateForm = () => {
    const { name , email, mobileNumber , city} = formData;
    if ( !name || !email || !mobileNumber || !city) {
      return false;
    }
    return true;
  }

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!validateForm()) {
      setError("Please fill all the fields.");
      setTimeout(() => setError(''), 5000);
      return;
    }

    try {
      /** Call the register method from ApiService */
      const response = await ApiService.registerUser(formData);
      console.log(response);

      /** Check if the response is successful */
      if (response?.Status === 201) {
        // setSuccessMessage(response?.Message || 'User regiister succesfully');
        SuccessFailAlert("success", response?.Message)
        navigate("/VerifyOtp", { 
                                state: {
                                email: response.Data.email,
                                userId: response.Data.userId
          }});
        
      } 
    } catch (error) {
      const errorMsg =  errorhandler(error, "register");
      setError(errorMsg);
      console.log(error);
      SuccessFailAlert("error", errorMsg);
      setTimeout(() => {
        setError("");
      }, 5000);

      setTimeout(() => {
        setSuccessMessage('');
        }, 2000);
    }
  };

  return (
    <section className="bg-transparent min-h-screen flex items-center justify-center">
      <div className="w-full max-w-md bg-transparent border border-white backdrop-blur-sm rounded-lg shadow-md p-8">
        <h1 className="text-2xl font-serif font-bold text-white text-center mb-6">Create an Account</h1>

        <form className="space-y-4" onSubmit={handleSubmit}>
          
          {/* Username */}
          <div>
            <label className="block text-white-400">Username</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleInputChange}
              required
              className="w-full px-3 py-2 bg-gray-700 border border-gray-600 text-white rounded-lg focus:ring-purple-500 focus:border-purple-500"
              placeholder="Enter your username"
            />
          </div>

          {/* Email */}
          <div>
            <label className="block text-white-400">Your Email</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleInputChange}
              required
              className="w-full px-3 py-2 bg-gray-700 border border-gray-600 text-white rounded-lg focus:ring-purple-500 focus:border-purple-500"
              placeholder="name@company.com"
            />
          </div>

          {/* Mobile Number */}
          <div>
            <label className="block text-white-400">Mobile Number</label>
            <input
              type="number"
              name="mobileNumber"
              value={formData.mobileNumber}
              onChange={handleInputChange}
              required
              className="w-full px-3 py-2 bg-gray-700 border border-gray-600 text-white rounded-lg focus:ring-purple-500 focus:border-purple-500"
              placeholder="Enter your mobile number"
            />
          </div>

          {/* City */}
          <div>
            <label className="block text-white-400">City</label>
            <input
              type="text"
              name="city"
              value={formData.city}
              onChange={handleInputChange}
              required
              className="w-full px-3 py-2 bg-gray-700 border border-gray-600 text-white rounded-lg focus:ring-purple-500 focus:border-purple-500"
              placeholder="Enter your city"
            />
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full bg-purple-600 hover:bg-purple-700 text-white font-medium py-2 rounded-lg"
          >
            Sign Up
          </button>

          {/* Already have an account? */}
          <p className="text-center text-white-400">
            Already have an account? <a href="/login" className="text-purple-400 hover:underline">Sign in</a>
          </p>
        </form>
      </div>
    </section>
  );
}
