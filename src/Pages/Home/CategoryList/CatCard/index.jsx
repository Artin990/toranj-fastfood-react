import { useShop } from "../../../../Context/ShopContext";

export default function CatCard({
  title,
  description,
  discountPercentage,
  image,
  discount,
  price,
  rate,
  duration,
  product,
}) {
  const { addToCart, toggleFavourite, isFav } = useShop();
  const liked = isFav(product?.id);

  return (
    <div className="flex items-stretch justify-center gap-5 bg-white rounded-lg shadow-m px-10 py-5 duration-300  hover:scale-104 hover:shadow-lg">
      <img
        src={image}
        alt={title}
        className="w-25 h-25 rounded-xl bg-[#F4F4F4] flex items-center justify-center shrink-0 p-3 self-center"
      />

      <div className="flex flex-col justify-between gap-2 flex-1">
        <div className="flex flex-col gap-2">
          <div className="flex justify-between items-center">
            <h3 className="text-[18px] peyda-bold">{title}</h3>
            <img
              onClick={() => toggleFavourite(product)}
              className={`w-4 cursor-pointer transition-all duration-500 hover:scale-110 ${liked ? "red-icon scale-120 animate-pulsing animate-twice" : "opacity-40"}`}
              src={`${import.meta.env.BASE_URL}assets/Image/Fav/SolarHeartAngleBold.svg`}
              alt=""
            />
          </div>

          <div className="flex gap-5 items-center">
            <div className="flex items-center justify-center gap-1">
              <img
                className="w-4 -mt-1 gold-icon"
                src={`${import.meta.env.BASE_URL}assets/Icon/CatFood/MaterialSymbolsLightStarShineRounded.svg`}
                alt=""
              />
              <span className="text-[12px]">{rate}</span>
            </div>
            <div className="flex items-center justify-center gap-1">
              <img
                className="w-3 -mt-1"
                src={`${import.meta.env.BASE_URL}assets/Icon/CatFood/IcSharpAccessTime.svg`}
                alt=""
              />
              <span className="text-[12px]">{duration} دقیقه</span>
            </div>
          </div>

          <p className="text-[14px] text-[#686868]">{description}</p>
        </div>

        <div className="flex justify-between items-center pt-2 border-t border-dashed border-gray-300">
          <div>
            <div className="flex justify-between gap-1 peyda-bold">
              {discount && (
                <s className="opacity-50">{price.toLocaleString("fa-IR")}</s>
              )}
            </div>
            <div className="flex gap-2">
              {discountPercentage && (
                <div className="flex items-center bg-[#FFA600] text-white px-1 rounded-sm text-[12px]">
                  {discountPercentage.toLocaleString("fa-IR")}%
                </div>
              )}
              <span className="peyda-bold">
                {(discount || price).toLocaleString("fa-IR")} تومان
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
  );
}
