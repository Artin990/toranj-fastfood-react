import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <div className="flex flex-col gap-4 w-[95%] lg:w-[85%] mx-auto my-[2%] pb-20 lg:pb-0">
      <div className="flex flex-col gap-10 bg-[#A90E06] rounded-2xl text-white py-6 px-5 lg:px-10 peyda-med">

        <div className="flex justify-between items-center text-[12px] lg:text-[16px]">
          <img src={`${import.meta.env.BASE_URL}assets/Image/Footer/Frame-229.svg`} className="w-16 lg:w-40 hover:animate-sink hover:animate-infinite" alt="" />
          <div className="flex items-center gap-2 lg:gap-3.5">
            <span>تماس با ترنج</span>
            <div className="w-px h-3 lg:h-6 bg-[#03676B]"></div>
            <span>3259756 - 021</span>
          </div>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 xl:grid-cols-5 gap-6 items-start">

          <div className="col-span-2 lg:col-span-1 xl:col-span-2 flex flex-col gap-2">
            <h3>درباره ترنج</h3>
            <span className="opacity-50 text-justify text-[13px] xl:text-[16px] leading-6">
              به رستوران ما خوش آمدید! ما با محیط دلنشین، غذاهای خوشمزه و خدمات
              عالی، تجربه‌ای لذت‌بخش برای شما فراهم می‌کنیم. همیشه خوشحال
              می‌شویم که شما را در میان مهمانانمان دیدار کنیم. با فضایی آرامش
              بخش و غذاهایی متنوع و لذیذ، رستوران ما مناسبترین انتخاب برای تمام
              لحظات شاد و لذت بخش شماست.
            </span>
          </div>

          <div className="flex flex-col gap-2 lg:px-5 xl:px-0">
            <h3 className="mb-2">لینک های مفید</h3>
            <div className="flex flex-col gap-3 text-[14px] xl:text-[16px]">
              <span><Link className="opacity-50 duration-500 hover:opacity-100" to={"/"}>خانه</Link></span>
              <span><Link className="opacity-50 duration-500 hover:opacity-100" to={"/order"}>سفارشات</Link></span>
              <span><Link className="opacity-50 duration-500 hover:opacity-100" to={"/favourite"}>علاقمندی</Link></span>
              <span><Link className="opacity-50 duration-500 hover:opacity-100" to={"/shopping-cart"}>سبد خرید</Link></span>
              <span><Link className="opacity-50 duration-500 hover:opacity-100" to={"*"}>درباره ما</Link></span>
            </div>
          </div>

          <div className="flex flex-col gap-2  lg:px-5 xl:px-0">
            <h3 className="mb-2">لینک های مفید</h3>
            <div className="flex flex-col gap-3 text-[14px] xl:text-[16px]">
              <span><Link className="opacity-50 duration-500 hover:opacity-100" to={"/"}>خانه</Link></span>
              <span><Link className="opacity-50 duration-500 hover:opacity-100" to={"/order"}>سفارشات</Link></span>
              <span><Link className="opacity-50 duration-500 hover:opacity-100" to={"/favourite"}>علاقمندی</Link></span>
              <span><Link className="opacity-50 duration-500 hover:opacity-100" to={"/shopping-cart"}>سبد خرید</Link></span>
              <span><Link className="opacity-50 duration-500 hover:opacity-100" to={"*"}>درباره ما</Link></span>
            </div>
          </div>

          <div className="col-span-2 lg:col-span-1 flex flex-col gap-3 ">
            <h3>اطلاعات تماس</h3>
            <div className="flex flex-col gap-1">
              <div className="flex gap-1.5 items-center shrink-0">
                <img className="w-4 white-icon opacity-85" src={`${import.meta.env.BASE_URL}assets/Image/Footer/MaterialSymbolsLocationOnOutlineRounded.svg`} alt="" />
                <span className="text-[13px xl:text-[16px]]">آدرس :</span>
              </div>
              <span className="peyda-light opacity-50 text-[12px] xl:text-[14px]">تهران , خیابان حافظ , کوچه 50</span>
            </div>
            <div className="flex flex-col gap-1">
              <div className="flex gap-1.5 items-center shrink-0">
                <img className="w-4 white-icon opacity-85" src={`${import.meta.env.BASE_URL}assets/Image/Footer/MaterialSymbolsPhoneEnabledOutline.svg`} alt="" />
                <span className="text-[13px] xl:text-[16px]">تلفن تماس :</span>
              </div>
              <span className="opacity-50 peyda-light text-[12px] xl:text-[14px]">021-2512313 - 021-123651</span>
            </div>
            <div className="flex flex-col gap-1">
              <div className="flex gap-1.5 items-center">
                <img className="w-4 white-icon opacity-85" src={`${import.meta.env.BASE_URL}assets/Image/Footer/UilInstagram.svg`} alt="" />
                <span className="text-[13px] xl:text-[16px]">اینستاگرام :</span>
              </div>
              <span className="opacity-50 peyda-light text-[12px] xl:text-[14px]">@toranj</span>
            </div>
            <div className="flex flex-col gap-1">
              <div className="flex gap-1.5 items-center">
                <img className="w-4 white-icon opacity-85" src={`${import.meta.env.BASE_URL}assets/Image/Footer/MdiClockTimeNineOutline.svg`} alt="" />
                <span className="text-[13px] xl:text-[16px]">ساعات کاری :</span>
              </div>
              <span className="opacity-50 peyda-light text-[12px] xl:text-[14px] leading-5">
                همه روزه (بجز جمعه ها): 8 صبح الی 3 بعد از ظهر و 4 عصر الی 11 شب
                — جمعه ها: 4 عصر الی 11 شب
              </span>
            </div>
          </div>

        </div>
      </div>

      <div className="bg-[#A90E06] rounded-2xl"></div>
      <div className="flex flex-col sm:flex-row justify-between items-center gap-3 bg-[#A90E06] rounded-2xl py-4 px-8 text-white peyda-bold">
        <p className="text-[11px] sm:text-[13px] lg:text-[14px] text-center sm:text-right">
          تمامی حقوق این وبسایت توسط کافه رستوران ترنج محفوظ است.
        </p>
        <div className="flex gap-2.5">
          <img className="w-6 invert-icon cursor-pointer duration-300 hover:animate-flash" src={`${import.meta.env.BASE_URL}assets/Image/Footer/ArcticonsTelegraph.svg`} alt="" />
          <img className="w-6 invert-icon cursor-pointer duration-300 hover:animate-flash" src={`${import.meta.env.BASE_URL}assets/Image/Footer/ArcticonsMyinsta.svg`} alt="" />
          <img className="w-6 invert-icon cursor-pointer duration-300 hover:animate-flash" src={`${import.meta.env.BASE_URL}assets/Image/Footer/ArcticonsWhatsapp.svg`} alt="" />
        </div>
      </div>

    </div>
  );
}