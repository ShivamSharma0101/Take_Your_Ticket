import Swal from "sweetalert2"

const SuccessFailAlert = (type , message) => {
    return Swal.fire({
        icon: type,
        title: message,
        timer: 2000,
        showConfirmButton: false,
        width: 300, 
    padding: "1rem",
    background: "#ffffff",
    customClass: {
      popup: "rounded-xl shadow-md p-3", 
      title: "text-base font-semibold text-gray-700 font-[Poppins]",
      icon: "scale-75", 
    },
  });
};

export default SuccessFailAlert;