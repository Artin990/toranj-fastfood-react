export default function Hero() {
  return (
    <div className="relative overflow-hidden -top-20">
      <img
        className="w-full h-62.5 sm:h-87.5 md:h-112.5 lg:h-137.5 xl:h-162.5 2xl:h-auto object-cover object-center"
        src={`${import.meta.env.BASE_URL}assets/Image/Hero/heroBG.jpg`}
        alt=""
      />
      <div
        className="absolute top-2/3 -translate-y-1/2 right-4 sm:right-10 lg:right-25
        w-[80%] sm:w-[55%] lg:w-[28%] flex flex-col gap-2 lg:gap-3 "
      >
        <span className="text-[#5F8888] peyda-med text-[11px] sm:text-[13px] lg:text-base">
          سفارش میپذیریم
        </span>
        <h1 className="text-lg sm:text-2xl lg:text-4xl peyda-black leading-8 lg:leading-normal">
          تجربه غذایی لذیذ و به یادماندنی
        </h1>
        <div className="border-r border-[#5F8888] px-2.5 hidden sm:block">
          <span className="opacity-60 leading-7 text-[12px] lg:text-[14px]">
            لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ، و با
            استفاده از طراحان گرافیک است، چاپگرها و متون بلکه لورم ایپسوم متن
            ساختگی با تولید سادگی نامفهوم از
          </span>
        </div>
        <button
          className="bg-[#A90E06] text-white rounded-lg py-1.5 lg:py-2
          w-fit px-4 lg:px-0 lg:w-[50%] xl:w-[30%]
          peyda-bold hover:cursor-pointer shadow-m text-[12px] lg:text-base mt-1 duration-300
          hover:scale-110  hover:shadow-lg"
        >
          اطلاعات رستوران
        </button>
      </div>
    </div>
  );
}
