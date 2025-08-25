import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import ApiService from "../../Service/ApiService";
import SuccessFailAlert from "../common/SuccessFailAlert";

function Login() {

        // const [email, setEmail] = useState('');
        // const [password, setPassword] = useState('');
        const [error, setError] = useState('');
        const navigate = useNavigate();
        const location = useLocation();

        const [formData, setFormData] = useState({
            email: '',
            password: ''
        });

        const from = location.state?.from?.pathname || '/home';

        const handleInputChange = (e) => {
            const {name, value} = e.target;
            setFormData({...formData, [name]: value});
        };

        const validateForm = () => {
            const { email, password} = formData;
            if (!email || !password ) {
                return false;
            }
            return true;
        }

        const handleSubmit = async (event) => {
            event.preventDefault();
            if (!validateForm()) {
                setError("Please fill all the fields.");
                setTimeout(()=> setError(''), 5000);
                return;
            }

            try {
                const response = await ApiService.loginUser(formData);
                if (response.Status === 200) {
                    console.log(response.Data.token)
                    localStorage.setItem('token', response.Data.token);
                    localStorage.setItem('role', response.Data.role);
                    localStorage.setItem('data', JSON.stringify(response.Data));
                    SuccessFailAlert("success",response?.Message);
                    navigate("/");
                } 
            } catch (error) {
                // setError(error.response?.data?.message || error.message);
                SuccessFailAlert("error", error.response?.data?.message || error.message)
                setTimeout(() => setError(''), 5000);
            }
        };

    return (
        <section className="w-full z-50 px-6 py-4 min-h-screen flex items-center justify-center">
            <div className="bg transparent backdrop-blur-sm border border-black-800 w-full max-w-md bg-white-300 rounded-lg shadow-md p-8">
                <h1 className="text-2xl font-serif font-bold text-white text-center mb-6">Sign in to your account</h1>
                {error && <p className="text-red-500 text-center mb-4">{error}</p>}
                <form className="space-y-4" onSubmit={handleSubmit}>
                    <div>
                        <label className="block text-white-400">Your email</label>
                        <input 
                        type="email" 
                        name="email"
                        value={formData.email} 
                        onChange={handleInputChange} 
                        required
                        className="w-full px-3 py-2 bg-gray-700 border border-gray-600 text-white rounded-lg focus:ring-purple-500 focus:border-purple-500" 
                        placeholder="name@company.com" />
                    </div>
                    <div>
                        <label className="block text-white-400">Password</label>
                        <input 
                        type="password" 
                        name="password"
                        value={formData.password} 
                        onChange={handleInputChange} 
                        required
                        className="w-full px-3 py-2 bg-gray-700 border border-gray-600 text-white rounded-lg focus:ring-purple-500 focus:border-purple-500" 
                        placeholder="••••••••" />
                    </div>
                    <div className="flex items-center justify-between text-sm text-white-400">
                        <div className="flex items-center">
                            <input 
                            type="checkbox" 
                            id="remember" 
                            className="mr-2" />
                            <label htmlFor="remember">Remember me</label>
                        </div>
                        <a href="#" className="text-White-800 hover:underline">Forgot password?</a>
                    </div>
                    <button 
                    type="submit" 
                    className="w-full bg-purple-600 hover:bg-purple-700 text-white font-medium py-2 rounded-lg">
                        Sign in
                        </button>
                    <p 
                    className="text-center text-white-900">
                        Don’t have an account? 
                        <a 
                        href="/register"
                        className="text-purple-600 hover:underline">
                            Sign up
                            </a></p>
                </form>
            </div>
        </section>
    );
}

export default Login;