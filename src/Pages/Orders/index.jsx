import { useNavigate } from "react-router-dom";
import { useShop } from "../../Context/ShopContext";
import OrderCard from "./OrderCard";

export default function Order() {
  const { orders } = useShop();
  const navigate = useNavigate();

  return (
    <>
      <div className="flex items-center justify-between w-[95%] sm:w-[90%] lg:w-[80%] mx-auto mt-px lg:mt-35">
        <div className="flex items-center gap-2 sm:gap-3">
          <h1 className="text-xl sm:text-2xl peyda-bold text-gray-800">سفارشات اخیر</h1>
          <span className="bg-[#A90E06] text-white text-xs peyda-bold px-2.5 sm:px-3 py-1 rounded-full">
            {orders.length} مورد
          </span>
        </div>
        <button
          onClick={() => navigate("/")}
          className="text-xs sm:text-sm peyda-med text-[#A90E06] border border-[#A90E06] px-3 sm:px-4 py-1.5 sm:py-2 rounded-xl hover:bg-red-50 transition-colors cursor-pointer"
        >
          سفارش بیشتر +
        </button>
      </div>

      <div className="flex flex-col items-center px-4 mb-[5%]">
        <div className="flex flex-col mt-[5%] bg-white w-[99%] sm:w-[99%] lg:w-[87%] rounded-2xl border border-gray-200 p-4 sm:p-8 lg:p-12 gap-4 sm:gap-6 overflow-y-auto max-h-[70vh] cm-scroll">
          {orders.length === 0 ? (
            <div className="flex flex-col items-center justify-center flex-1 gap-3 text-[#686868] py-12">
              <img
                src={`${import.meta.env.BASE_URL}assets/Image/Fav/LsiconOrderCloseOutline.svg`}
                className="red-icon w-10 sm:w-12 animate-bounce"
                alt=""
              />
              <p className="peyda-med text-sm sm:text-base">هنوز سفارشی ثبت نکردی!</p>
            </div>
          ) : (
            orders.map((order) =>
              order.items.map((item) => (
                <OrderCard
                  key={`${order.id}-${item.id}`}
                  item={item}
                  date={order.date}
                  status={order.status}
                />
              ))
            )
          )}
        </div>
      </div>
    </>
  );
}