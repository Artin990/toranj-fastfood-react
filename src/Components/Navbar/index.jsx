import { NavLink } from "react-router-dom";
import { useAuth } from "../../Context/AuthContext";

export default function Navbar() {
  const { openLogin, user, logout } = useAuth();

  return (
    <>
      {/* نو بار دسکتاپ */}
      <nav className="hidden lg:flex justify-between w-[70%] z-50 top-12 left-[50%] translate-x-[-50%] absolute">
        <div className="flex items-center gap-9">
          <img
            src={`${import.meta.env.BASE_URL}assets/Icon/NavIcons/LOGO.png`}
            className="animate-sink animate-twice"
            alt=""
          />
          <ul className="flex items-center gap-6 peyda-bold">
            <li>
              <NavLink className={`flex flex-col items-center gap-1`} to={"/"}>
                {({ isActive }) => (
                  <>
                    <img
                      className={`w-6 ${isActive ? "red-icon" : ""} `}
                      src={`${import.meta.env.BASE_URL}assets/Icon/NavIcons/Home.svg`}
                      alt=""
                    />
                    خانه
                    {isActive && (
                      <span className="relative flex size-2">
                        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-red-600 opacity-75"></span>
                        <span className="relative inline-flex size-2 rounded-full bg-red-800"></span>
                      </span>
                    )}
                  </>
                )}
              </NavLink>
            </li>
            <li>
              <NavLink
                className={`flex flex-col items-center gap-1`}
                to={"/orders"}
              >
                {({ isActive }) => (
                  <>
                    <img
                      className={`w-6 ${isActive ? "red-icon" : ""} `}
                      src={`${import.meta.env.BASE_URL}assets/Icon/NavIcons/Orders.svg`}
                      alt=""
                    />
                    سفارشات
                    {isActive && (
                      <span className="relative flex size-2">
                        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-red-600 opacity-75"></span>
                        <span className="relative inline-flex size-2 rounded-full bg-red-800"></span>
                      </span>
                    )}
                  </>
                )}
              </NavLink>
            </li>
            <li>
              <NavLink
                className={`flex flex-col items-center gap-1`}
                to={"/favourite"}
              >
                {({ isActive }) => (
                  <>
                    <img
                      className={`w-6 ${isActive ? "red-icon" : ""} `}
                      src={`${import.meta.env.BASE_URL}assets/Icon/NavIcons/Favourite.svg`}
                      alt=""
                    />
                    علاقه‌مندی‌ها
                    {isActive && (
                      <span className="relative flex size-2">
                        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-red-600 opacity-75"></span>
                        <span className="relative inline-flex size-2 rounded-full bg-red-800"></span>
                      </span>
                    )}
                  </>
                )}
              </NavLink>
            </li>
            <li>
              <NavLink
                className={`flex flex-col items-center gap-1`}
                to={"/shopping-cart"}
              >
                {({ isActive }) => (
                  <>
                    <img
                      className={`w-6 ${isActive ? "red-icon" : ""} `}
                      src={`${import.meta.env.BASE_URL}assets/Icon/NavIcons/ShoppingCart.svg`}
                      alt=""
                    />
                    سبدخرید
                    {isActive && (
                      <span className="relative flex size-2">
                        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-red-600 opacity-75"></span>
                        <span className="relative inline-flex size-2 rounded-full bg-red-800"></span>
                      </span>
                    )}
                  </>
                )}
              </NavLink>
            </li>
          </ul>
        </div>

        {user ? (
          <button
            onClick={logout}
            className="flex items-center px-[4%] h-10 rounded-lg gap-1 bg-white text-[#A90E06] peyda-bold cursor-pointer shadow-xs duration-300 hover:scale-107"
          >
            خروج
            <img
              src={`${import.meta.env.BASE_URL}assets/Icon/NavIcons/SolarLogout3Outline.svg`}
              className="w-6 red-icon"
              alt=""
            />
          </button>
        ) : (
          <button
            onClick={openLogin}
            className="flex items-center px-[4%] h-10 rounded-lg gap-1 bg-red-900 text-white peyda-bold cursor-pointer shadow-xs duration-300 hover:scale-107"
          >
            ورود
            <img
              className="invert-icon w-6"
              src={`${import.meta.env.BASE_URL}assets/Icon/NavIcons/User.svg`}
              alt=""
            />
          </button>
        )}
      </nav>

      {/* نو موبایل */}
      <nav className="lg:hidden fixed bottom-0 left-0 right-0 z-50 bg-white border-t border-gray-100 shadow-lg">
        <ul className="flex items-center justify-around py-3 px-4">
          <li>
            <NavLink
              to={"/"}
              className={({ isActive }) =>
                `flex flex-col items-center gap-1 text-[10px] peyda-med transition-colors
                ${isActive ? "text-[#A90E06]" : "text-[#686868]"}`
              }
            >
              {({ isActive }) => (
                <>
                  <img
                    className={`w-6 ${isActive ? "red-icon animate-bounce" : "opacity-50"}`}
                    src={`${import.meta.env.BASE_URL}assets/Icon/NavIcons/Home.svg`}
                    alt=""
                  />
                  خانه
                </>
              )}
            </NavLink>
          </li>
          <li>
            <NavLink
              to={"/orders"}
              className={({ isActive }) =>
                `flex flex-col items-center gap-1 text-[10px] peyda-med transition-colors
                ${isActive ? "text-[#A90E06]" : "text-[#686868]"}`
              }
            >
              {({ isActive }) => (
                <>
                  <img
                    className={`w-6 ${isActive ? "red-icon animate-bounce" : "opacity-50"}`}
                    src={`${import.meta.env.BASE_URL}assets/Icon/NavIcons/Orders.svg`}
                    alt=""
                  />
                  سفارشات
                </>
              )}
            </NavLink>
          </li>
          <li>
            <NavLink
              to={"/favourite"}
              className={({ isActive }) =>
                `flex flex-col items-center gap-1 text-[10px] peyda-med transition-colors
                ${isActive ? "text-[#A90E06]" : "text-[#686868]"}`
              }
            >
              {({ isActive }) => (
                <>
                  <img
                    className={`w-6 ${isActive ? "red-icon animate-bounce" : "opacity-50"}`}
                    src={`${import.meta.env.BASE_URL}assets/Icon/NavIcons/Favourite.svg`}
                    alt=""
                  />
                  علاقه‌مندی‌ها
                </>
              )}
            </NavLink>
          </li>
          <li>
            <NavLink
              to={"/shopping-cart"}
              className={({ isActive }) =>
                `flex flex-col items-center gap-1 text-[10px] peyda-med transition-colors
                ${isActive ? "text-[#A90E06]" : "text-[#686868]"}`
              }
            >
              {({ isActive }) => (
                <>
                  <img
                    className={`w-6 ${isActive ? "red-icon animate-bounce" : "opacity-50"}`}
                    src={`${import.meta.env.BASE_URL}assets/Icon/NavIcons/ShoppingCart.svg`}
                    alt=""
                  />
                  سبدخرید
                </>
              )}
            </NavLink>
          </li>
          <li>
            {user ? (
              <button
                onClick={logout}
                className="flex flex-col items-center gap-1 text-[10px] peyda-med text-[#686868] cursor-pointer"
              >
                <img
                  src={`${import.meta.env.BASE_URL}assets/Icon/NavIcons/SolarLogout3Outline.svg`}
                  className="w-6 opacity-50"
                  alt=""
                />
                خروج
              </button>
            ) : (
              <button
                onClick={openLogin}
                className="flex flex-col items-center gap-1 text-[10px] peyda-med text-[#686868] cursor-pointer"
              >
                <img
                  className="w-6 opacity-50"
                  src={`${import.meta.env.BASE_URL}assets/Icon/NavIcons/User.svg`}
                  alt=""
                />
                ورود
              </button>
            )}
          </li>
        </ul>
      </nav>

      <div className="lg:hidden h-16" />
    </>
  );
}