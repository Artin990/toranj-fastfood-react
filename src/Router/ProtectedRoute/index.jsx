import { useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../Context/AuthContext";
import notify from "../../Utils/notify";

export default function ProtectedRoute({ children }) {
  const { user, openLogin } = useAuth();
  const navigate = useNavigate();
  const notified = useRef(false);

  useEffect(() => {
    if (!user && !notified.current) {
      notified.current = true;
      notify("error", "برای دسترسی به این بخش ابتدا وارد شوید");
      openLogin();
      navigate("/");
    }
  }, [user]);

  if (!user) return null;

  return children;
}
