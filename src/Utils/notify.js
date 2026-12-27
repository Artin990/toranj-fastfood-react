import toast from "react-hot-toast";

const notify = (type, message) => {
  toast[type](message, {
    duration: 3000,
    position: "top-center",
    style: {
      background: "#A90E06",
      color: "#fff",
    },
  });
};

export default notify;
