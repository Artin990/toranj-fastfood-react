import Navbar from "./Components/Navbar";
import Footer from "./Components/Footer";
import { Route, Routes, useLocation } from "react-router-dom";
import Home from "./Pages/Home";
import { Toaster } from "react-hot-toast";
import ShopBasket from "./Pages/ShopBasket";
import Favourite from "./Pages/Favourite";
import Order from "./Pages/Orders";
import NotFound from "./Pages/NotFound";
import LoginModal from "./Components/LoginModal";
import ProtectedRoute from "./Router/ProtectedRoute";
import PageTransition from "./Layout/PageTransition";
import { AnimatePresence } from "framer-motion";

export default function App() {
   const location = useLocation(); 
  return (
    <>
      <Navbar />

      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          <Route
            path={"/"}
            element={
              <PageTransition>
                <Home />
              </PageTransition>
            }
          />

          <Route
            path={"/orders"}
            element={
              <ProtectedRoute>
                <PageTransition>
                  <Order />
                </PageTransition>
              </ProtectedRoute>
            }
          />
          <Route
            path={"/favourite"}
            element={
              <ProtectedRoute>
                <PageTransition>
                  <Favourite />
                </PageTransition>
              </ProtectedRoute>
            }
          />
          <Route
            path={"/shopping-cart"}
            element={
              <ProtectedRoute>
                <PageTransition>
                  <ShopBasket />
                </PageTransition>
              </ProtectedRoute>
            }
          />

          <Route
            path={"*"}
            element={
              <PageTransition>
                <NotFound />
              </PageTransition>
            }
          />
        </Routes>
      </AnimatePresence>

      <LoginModal />
      <Footer />
      <Toaster />
    </>
  );
}
