import { useEffect, useState } from "react";
import { Autoplay, Navigation } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/navigation";
import { useShop } from "../../../Context/ShopContext";
import { useNavigate } from "react-router-dom";

export default function SpecialDiscount() {
  const navigate = useNavigate();
  const [disProduct, setDisProduct] = useState();
  const { addToCart } = useShop();

  useEffect(() => {
    (async () => {
      try {
        const res = await fetch(`${import.meta.env.BASE_URL}db.json`);
        if (!res.ok) throw new Error("Bad Request");
        const data = await res.json();
        setDisProduct(data.products);
      } catch (error) {
        console.log(error.message);
      }
    })();
  }, []);

  return (
    <div>
      <div className="flex items-center justify-center mt-[5%] gap-4 sm:gap-8 lg:gap-12 px-4">
        <div className="flex-1 border-t border-dashed border-gray-400"></div>
        <h2 className="text-[clamp(18px,3vw,28px)] peyda-bold opacity-70 shrink-0">
          تخفیفات ویژه
        </h2>
        <div className="flex-1 border-t border-dashed border-gray-400"></div>
      </div>

      <div className="relative flex justify-center mx-auto w-[95%] sm:w-[85%] lg:w-[75%] my-[5%] text-white">
        <img
          className="w-full absolute inset-0 h-full object-cover rounded-2xl"
          src={`${import.meta.env.BASE_URL}assets/Image/DownlaodApp/APPbg.png`}
          alt=""
        />

        <Swiper
          modules={[Navigation, Autoplay]}
          navigation={false}
          spaceBetween={0}
          breakpoints={{
            0:   { slidesPerView: 2 },
            480: { slidesPerView: 3 },
            768: { slidesPerView: 4 },
            1024:{ slidesPerView: 4 },
            1280:{ slidesPerView: 5 },
          }}
          autoplay={{ delay: 2500, disableOnInteraction: false }}
          loop={true}
          className="rounded-lg w-full"
          style={{ height: "clamp(180px, 30vw, 288px)" }}
        >
          {disProduct?.map((item) =>
            item.discount ? (
              <SwiperSlide key={item.id}>
                <div className="flex flex-col justify-center items-center z-50 gap-2 h-full px-1">
                  <img
                    className="h-[clamp(60px,10vw,120px)] object-contain duration-300 hover:animate-scale"
                    src={item.image}
                    alt=""
                  />
                  <h2 className="peyda-bold text-[clamp(11px,2vw,18px)] text-center line-clamp-1">
                    {item.title}
                  </h2>
                  <span className="peyda-bold text-[clamp(10px,1.5vw,16px)]">
                    {item.discount.toLocaleString("fa-IR")} تومان
                  </span>
                  <button
                    onClick={() => {
                      addToCart(item);
                      navigate("/shopping-cart");
                    }}
                    className="peyda-bold bg-red-900 rounded-lg text-[clamp(10px,1.5vw,14px)] duration-300 cursor-pointer hover:bg-[#FFA600] px-[clamp(8px,2vw,12px)] py-[clamp(4px,1vw,8px)] hover:animate-scale hover:shadow-lg"
                  >
                    سفارش دهید
                  </button>
                </div>
              </SwiperSlide>
            ) : null
          )}
        </Swiper>
      </div>
    </div>
  );
}