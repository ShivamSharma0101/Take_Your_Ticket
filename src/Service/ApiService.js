import axios from "axios"

export default class ApiService {

    static Base_URL = "http://localhost:8085"

    static getHeader() {
        const token = localStorage.getItem("token");
        return {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/jason"
        }
    };

    /** Auth */
    /*This register a new user  */
    static async registerUser(registration){
        const response = await axios.post(`${this.Base_URL}/auth/register`, registration)
        return response.data;
    }

    /* This login a register user */
    static async loginUser(login){
        // const response = await ApiService.loginUser({email, password});
        const response = await axios.post(`${this.Base_URL}/auth/login`, login)
        return response.data;
    }

    /** This is verify email with otp */
    static async verifyOtp(OTP, userId) {
        const response = await axios.get(`${this.Base_URL}/auth/verifyOTP`, {
            params:{
                OTP,
                userId
            }
        });
        return response.data;    
    }

    /** This is for set Password */
    static async setPassword(userId, password) {
        const response = await axios.get(`${this.Base_URL}/auth/setPassword`, {
            params: {
                userId,
                password
            }
        });
        return response.data;
    }


    /** AUTHENTICATION CHECKER */
    static logout() {
        localStorage.removeItem('token')
        localStorage.removeItem('role') 
        localStorage.removeItem('data')
    }

    static isAuthennticated() {
        const token = localStorage.getItem('token')
        return  !!token
    }

    static userType() {
        const role = localStorage.getItem('role')
        if(role === 'SUPER_ADMIN') {
            return "SUPER_ADMIN";

        } else if (role === 'ADMIN') {
            return "ADMIN";
            
        } else {
            return "USER";
        }
    }

    /** Token get */
    static #tokenget()
    {
        const token = localStorage.getItem('token');
        if(!token == null || !token == undefined || !token == "")
        {
            return token;
        }
        return null;
    }

    /** Train SearchPage */
    static async getStations(station) 
    {
        const response = await axios.get(`${this.Base_URL}/stations/getSt`, {
            params: {
                station
            },
            headers: {
                Authorization: `Bearer ${this.#tokenget()}`
            }
        });
        return response.data;
    }

    static async getBtnTwoStations(source, destination, date)
    {
        const response = await axios.get(`${this.Base_URL}/trains/from/${source}/to/${destination}/${date}` , {
            headers: {
                Authorization: `Bearer ${this.#tokenget()}`
            }
        });
        return response.data;
    }

}