import { useShop } from "../../../Context/ShopContext";

export default function ShopBasketCard({ product }) {
  const { removeFromCart } = useShop();

  return (
    <div className="flex items-center justify-between bg-white py-3 sm:py-4 px-4 sm:px-8 lg:px-12 rounded-2xl shadow-xs peyda-med gap-2 sm:gap-4">
      <img
        onClick={() => removeFromCart(product.id)}
        className="w-5 sm:w-6 red-icon cursor-pointer shrink-0 hover:animate-scale"
        src={`${import.meta.env.BASE_URL}assets/Image/BasketShop/LetsIconsRemoveLight.svg`}
        alt=""
      />
      <img
        className="w-14 h-14 sm:w-20 sm:h-20 rounded-xl bg-[#F4F4F4] shrink-0 p-2 sm:p-3 object-contain hover:animate-jiggle"
        src={product.image}
        alt={product.title}
      />
      <h3 className="text-[13px] sm:text-[15px] flex-1 min-w-0 truncate">
        {product.title}
      </h3>
      <span className="text-[12px] sm:text-[14px] shrink-0 hidden sm:block">
        {(product.discount || product.price).toLocaleString("fa-IR")} تومان
      </span>
      <div className="text-[12px] sm:text-[14px] shrink-0 bg-[#F4F4F4] px-2 sm:px-3 py-1 rounded-lg">
        {product.quantity}
      </div>
      <span className="text-[12px] sm:text-[14px] shrink-0 peyda-bold">
        {((product.discount || product.price) * product.quantity).toLocaleString("fa-IR")} تومان
      </span>
    </div>
  );
}