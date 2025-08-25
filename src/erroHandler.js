export const errorhandler = (error, context = "") => {
    if(!error.response) {
      return "Network error.Please check your connection.";
    }
      const status = error.response.status;
      const message = {

        register: {
          400: "Registration failed. Email/Phone number already in use.",
          401: "Unauthorized access. Please log in first.",
          500: "Server error. Try again later.",
        },
        
        login: {
          400: "Invalid credentials. Please try again.",
          403: "Your account is blocked. Contact support.",
          500: "Login service is down. Try later.",
        }
      }


      return message[context]?.[status] || `Error ${status}: ${error.response.data.message || "Something went wrong."}`;
};