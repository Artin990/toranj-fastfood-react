import { useShop } from "../../Context/ShopContext";
import { useNavigate } from "react-router-dom";

export default function Favourite() {
  const { favourite, toggleFavourite, addToCart } = useShop();
  const navigate = useNavigate();

  if (favourite.length === 0) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-4 text-center px-4">
        <img
          src={`${import.meta.env.BASE_URL}assets/Image/Fav/SolarHeartsBroken.svg`}
          className="red-icon w-16 sm:w-20 animate-heartbeat animate-duration-2000 animate-infinite"
          alt=""
        />
        <h2 className="text-lg sm:text-xl peyda-bold text-gray-700">
          هنوز چیزی به علاقه‌مندی‌ها اضافه نکردی!
        </h2>
        <p className="text-[#686868] peyda-regular text-sm">
          از منوی اصلی محصولات مورد علاقه‌ات رو ذخیره کن
        </p>
        <button
          onClick={() => navigate("/")}
          className="mt-2 bg-[#A90E06] text-white px-6 sm:px-8 py-2.5 sm:py-3 rounded-xl peyda-med text-sm cursor-pointer duration-300 hover:scale-110 hover:shadow-lg  "
        >
          رفتن به منو
        </button>
      </div>
    );
  }

  return (
    <>
      <hr className="hidden lg:block w-full bg-amber-600 lg:mt-35 opacity-8" />
      <div className="min-h-screen px-4 py-px sm:py-px lg:mt-5">
        <div className="w-[95%] sm:w-[90%] lg:w-[80%] mx-auto">
          <div className="flex items-center justify-between mb-6 sm:mb-8">
            <div className="flex items-center gap-2 sm:gap-3">
              <h1 className="text-xl sm:text-2xl peyda-bold text-gray-800">
                علاقه‌مندی‌ها
              </h1>
              <span className="bg-[#A90E06] text-white text-xs peyda-bold px-2.5 sm:px-3 py-1 rounded-full">
                {favourite.length} مورد
              </span>
            </div>
            <button
              onClick={() => navigate("/")}
              className="text-xs sm:text-sm peyda-med text-[#A90E06] border border-[#A90E06] px-3 sm:px-4 py-1.5 sm:py-2 rounded-xl hover:bg-red-50 transition-colors cursor-pointer"
            >
              افزودن بیشتر +
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-5 ">
            {favourite.map((product) => (
              <div
                key={product.id}
                className="flex items-stretch gap-3 sm:gap-5 bg-white rounded-lg shadow-m px-4 sm:px-6 lg:px-8 py-4 sm:py-5 duration-300 hover:scale-104 hover:shadow-lg"
              >
                <img
                  src={product.image}
                  className="w-20 h-20 sm:w-24 sm:h-24 rounded-xl bg-[#F4F4F4] shrink-0 p-2 sm:p-3 self-center object-contain"
                  alt=""
                />

                <div className="flex flex-col flex-1 justify-between gap-1 min-w-0">
                  <div className="flex flex-col gap-1">
                    <div className="flex justify-between items-start gap-2">
                      <h3 className="peyda-bold text-[15px] sm:text-[18px] text-gray-800 leading-6 truncate">
                        {product.title}
                      </h3>
                      <img
                        onClick={() => toggleFavourite(product)}
                        className="w-4 cursor-pointer transition-all red-icon duration-500 hover:scale-110 shrink-0 scale-120 animate-pulsing animate-twice"
                        src={`${import.meta.env.BASE_URL}assets/Image/Fav/SolarHeartAngleBold.svg`}
                        alt=""
                      />
                    </div>

                    <p className="text-[13px] sm:text-[14px] text-[#686868] peyda-light line-clamp-2 leading-5">
                      {product.description}
                    </p>

                    <div className="flex gap-3 sm:gap-5 items-center">
                      <div className="flex items-center gap-1">
                        <img
                          className="w-4 -mt-1 gold-icon"
                          src={`${import.meta.env.BASE_URL}assets/Icon/CatFood/MaterialSymbolsLightStarShineRounded.svg`}
                          alt=""
                        />
                        <span className="text-[12px]">{product.rating}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <img
                          className="w-3 -mt-1"
                          src={`${import.meta.env.BASE_URL}assets/Icon/CatFood/IcSharpAccessTime.svg`}
                          alt=""
                        />
                        <span className="text-[12px]">
                          {product.prepTime} دقیقه
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="flex justify-between items-center pt-2 border-t border-dashed border-gray-300">
                    <div className="flex flex-col">
                      {product.discount && (
                        <s className="text-[10px] text-gray-400">
                          {product.price.toLocaleString("fa-IR")}
                        </s>
                      )}
                      <div className="flex items-center gap-1">
                        {product.discountPercent && (
                          <span className="bg-[#FFA600] text-white text-[10px] px-1 rounded peyda-bold">
                            {product.discountPercent}%
                          </span>
                        )}
                        <span className="text-sm peyda-bold text-gray-800">
                          {(product.discount || product.price).toLocaleString(
                            "fa-IR",
                          )}{" "}
                          تومان
                        </span>
                      </div>
                    </div>

                    <button
                      onClick={() => addToCart(product)}
                      className="flex items-center text-[20px] text-gray-400 cursor-pointer shadow-m bg-[#F4F4F4] py-1.5 px-4 rounded-lg duration-500 hover:scale-110 hover:animate-jiggle hover:text-red-800"
                    >
                      +
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
