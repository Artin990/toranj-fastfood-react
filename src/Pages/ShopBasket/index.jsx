import { useState } from "react";
import { useShop } from "../../Context/ShopContext";
import ShopBasketCard from "./ShopBasketCard";
import { useNavigate } from "react-router-dom";

export default function ShopBasket() {
  const navigate = useNavigate();
  const { cart, addOrder } = useShop();
  const [cashOut, setCashOut] = useState(false);
  const total = cart.reduce((sum, item) => {
    return sum + (item.discount || item.price) * item.quantity;
  }, 0);

  const handlePayment = (type) => {
    addOrder(type);
    setCashOut(false);
    navigate("/orders");
  };

  return (
    <div className="flex flex-col gap-20 justify-center pt-px lg:pt-0 lg:min-h-screen px-4 sm:px-8 lg:px-16 animate-fade-down">
      <div className="flex flex-col gap-3 justify-center items-center lg:hidden">
        <img
          src="../../../public/assets/Icon/NavIcons/LOGO.png"
          className="w-30 animate-bounce animate-twice"
          alt=""
        />
        <p className="text-[14px] text-[#686868] peyda-bold opacity-80">
          ممنون از اینکه مارو انتخاب کردید ❤️
        </p>
      </div>
      <div className="flex flex-col lg:grid lg:grid-cols-3 gap-6 lg:gap-8 items-start">
        <div className="lg:col-span-2 flex flex-col w-full gap-4">
          {cart.length === 0 ? (
            <div className="flex flex-col items-center bg-white rounded-2xl p-8 sm:p-10 text-center text-[#686868] peyda-med gap-2">
              <img
                src={`${import.meta.env.BASE_URL}assets/Image/Fav/SolarCart3Outline.svg`}
                className="mb-3 red-icon w-12 sm:w-16 animate-bounce"
              />
              سبد خریدت خالیه!
            </div>
          ) : (
            cart.map((item) => <ShopBasketCard key={item.id} product={item} />)
          )}
        </div>

        <div className="flex flex-col gap-4 bg-white py-5 sm:py-7 px-5 sm:px-8 rounded-2xl shadow-xs peyda-med w-full">
          <h3 className="flex justify-center items-center peyda-bold text-[18px] sm:text-[22px]">
            جمع کل سبد خرید
          </h3>
          <div className="flex justify-between items-center text-[#686868] px-2 sm:px-3 text-[14px] sm:text-[16px]">
            <span>جمع جزء</span>
            <span>{total.toLocaleString("fa-IR")} تومان</span>
          </div>
          <hr className="opacity-10" />
          <div className="flex justify-between items-center text-[#686868] px-2 sm:px-3 text-[14px] sm:text-[16px]">
            <span>مجموع</span>
            <span>{total.toLocaleString("fa-IR")} تومان</span>
          </div>
          <hr className="opacity-10" />
          <button
            onClick={() => cart.length > 0 && setCashOut(true)}
            className="bg-[#A90E06]  shadow-xs cursor-pointer peyda-med text-[15px] sm:text-[18px] text-white py-2.5 sm:py-3 rounded-2xl  duration-500 hover:scale-102"
          >
            ادامه جهت تسویه حساب
          </button>
        </div>
      </div>

      {cashOut && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 text-center px-4">
          <div className="bg-white rounded-2xl shadow-xl p-6 sm:p-8 w-full max-w-md flex flex-col gap-4 sm:gap-5 peyda-med">
            <button
              onClick={() => setCashOut(false)}
              className="text-gray-400 hover:text-gray-600 cursor-pointer text-lg text-right"
            >
              ✕
            </button>
            <div className="flex flex-col gap-0.5">
              <h3 className="peyda-bold text-center text-[18px] sm:text-[22px] text-gray-800">
                روش پرداختی خودرا انتخاب کنید
              </h3>
              <span className="peyda-light text-[12px] text-[#A90E06]">
                "این مودال جهت تست ویژگی های سایت است"
              </span>
            </div>
            <hr className="opacity-10" />
            <div className="flex flex-col gap-2 text-[#686868] text-sm">
              {cart.map((item) => (
                <div key={item.id} className="flex justify-between">
                  <span>
                    {item.title} × {item.quantity}
                  </span>
                  <span>
                    {(
                      (item.discount || item.price) * item.quantity
                    ).toLocaleString("fa-IR")}{" "}
                    تومان
                  </span>
                </div>
              ))}
            </div>
            <hr className="opacity-10" />
            <div className="flex justify-between peyda-bold text-gray-800">
              <span>مبلغ قابل پرداخت</span>
              <span>{total.toLocaleString("fa-IR")} تومان</span>
            </div>
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-5 items-center justify-center">
              <button
                onClick={() => handlePayment("online")}
                className="w-full sm:w-auto bg-[#A90E06] text-white px-6 sm:px-8 py-2.5 sm:py-3 rounded-xl peyda-med text-sm duration-300 hover:scale-102"
              >
                پرداخت آنلاین
              </button>
              <button
                onClick={() => handlePayment("cash")}
                className="w-full sm:w-auto border border-[#A90E06] text-[#A90E06] px-6 sm:px-8 py-2.5 sm:py-3 rounded-xl peyda-med text-sm duration-300 hover:scale-102"
              >
                پرداخت درب منزل
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
