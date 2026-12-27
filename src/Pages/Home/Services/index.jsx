export default function Services() {
  return (
    <div className="timeline-view flex flex-col gap-12 animate-fade-in-up animate-range-[entry_10%_contain_10%]">
      <div className="flex items-center justify-center mt-[5%] gap-4 sm:gap-8 lg:gap-12 px-4">
        <div className="flex-1 border-t border-dashed border-gray-400"></div>
        <h2 className="text-[clamp(18px,3vw,28px)] peyda-bold opacity-70 shrink-0">
          خدمات ما
        </h2>
        <div className="flex-1 border-t border-dashed border-gray-400"></div>
      </div>
      <div className="flex w-[90%] mx-auto gap-7 md:gap-12 lg:gap-15 justify-center items-center">
        <div className="flex flex-col items-center w-60 gap-2.5">
          <img
            className="w-24 duration-400 hover:animate-wiggle-more hover:scale-115"
            src={`${import.meta.env.BASE_URL}assets/Image/Services/Group-61.png`}
            alt=""
          />
          <h2 className="text-[14px] md:text-[18px] text-center lg:text-[20px] peyda-med">
            رزرو آنلاین
          </h2>
          <span className="hidden lg:block text-center opacity-60">
            در ترخون به صورت انلاین سفارش بده و در سریع ترین زمان تحویل بگیر
          </span>
        </div>
        <div className="flex flex-col items-center w-60 gap-2.5">
          <h2 className="text-[14px] md:text-[18px] text-center lg:text-[20px] peyda-med">
            خدمات تحویل
          </h2>
          <span className="hidden lg:block text-center opacity-60">
            در سریع ترین زمان و با بهترین بسته بندی سفارشتو تحویل بگیر
          </span>
          <img
            className="w-24 duration-400 hover:animate-wiggle-more hover:scale-115"
            src={`${import.meta.env.BASE_URL}assets/Image/Services/Group-62.png`}
            alt=""
          />
        </div>
        <div className="flex flex-col items-center w-60 gap-2.5">
          <img
            className="w-24 duration-400 hover:animate-wiggle-more hover:scale-115"
            src={`${import.meta.env.BASE_URL}assets/Image/Services/Group-63.png`}
            alt=""
          />
          <h2 className="text-[14px] md:text-[18px] text-center lg:text-[20px] peyda-med">
            خدمات بیرون بر
          </h2>
          <span className="hidden lg:block text-center opacity-60">
            در اپلیکیشن ترخون میتونی سفارشتو به صورت بیرون بر ثبت کنی
          </span>
        </div>
        <div className="flex flex-col items-center w-60 gap-2.5">
          <h2 className="text-[14px] md:text-[18px]  text-center lg:text-[20px] peyda-med">
            خدمات پذیرایی
          </h2>
          <span className="hidden lg:block text-center opacity-60">
            خیلی سریع میتونی سفارشتو ثبت کنی و از خدمات پذیرایی رستوران استفاده
            کنی
          </span>
          <img
            className="w-24 duration-400 hover:animate-wiggle-more hover:scale-115"
            src={`${import.meta.env.BASE_URL}assets/Image/Services/Group-64.png`}
            alt=""
          />
        </div>
      </div>
    </div>
  );
}
