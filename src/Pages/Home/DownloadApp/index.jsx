export default function DownloadApp() {
  return (
    <div className="timeline-view relative xl:my-[13%] my-[10%] flex justify-center animate-zoom-in animate-range-[entry_10%_contain_10%]">
      <img
        className="w-[95%] h-23 sm:h-37.5 xl:h-full xl:w-[80%]"
        src={`${import.meta.env.BASE_URL}assets/Image/DownlaodApp/APPbg.png`}
        alt=""
      />
      <div className="absolute inset-0 flex items-center justify-between w-[85%] lg:w-[65%] gap-2 md:gap-11 mx-auto text-white">
        <div className=" leading-5 lg:leading-12">
          <h1 className="text-[18px] md:text-4xl peyda-bold flex">
            دانلود <div className="text-red-900">اپلیکیشن</div> ترنج
          </h1>
          <span className="text-[10px] md:text-[13px] lg:text-[12px] xl:peyda-bold opacity-65">
            با نصب اپلیکیشن ترنج راحت تر سفارشتو ثبت کن و از غذات لذت ببر.
          </span>
        </div>

        <div className="flex flex-col gap-2 lg:gap-4 shrink-0">
          <div className="flex gap-2 lg:gap-4 text-[10px] lg:text-[16px]">
            <button className="flex gap-3 px-1 py-1 justify-center hover:scale-105 items-center peyda-bold rounded-md bg-white text-gray-600 xl:px-10 xl:py-3 duration-300 lg:rounded-lg hover:opacity-80 cursor-pointer">
              دریافت از
              <img
                className="w-4 md:w-6"
                src={`${import.meta.env.BASE_URL}assets/Image/DownlaodApp/LogosAppleAppStore.svg`}
                alt=""
              />
            </button>
            <button className="flex gap-3 px-1 py-1 items-center  hover:scale-105 justify-center peyda-bold rounded-md bg-white text-gray-600 xl:px-10 xl:py-3 duration-300 lg:rounded-lg hover:opacity-80 cursor-pointer">
              دریافت از
              <img
                className="w-4 md:w-6"
                src={`${import.meta.env.BASE_URL}assets/Image/DownlaodApp/LogosGooglePlayIcon.svg`}
                alt=""
              />
            </button>
          </div>
          <button className="flex  hover:scale-105 gap-3 px-0.5 py-0.5 text-[10px] lg:text-[16px] items-center justify-center peyda-bold rounded-md bg-white text-gray-600 xl:px-15 xl:py-3 duration-300 lg:rounded-lg hover:opacity-80 cursor-pointer">
            دریافت مستقیــم
            <img
              className="w-6 md:w-8"
              src={`${import.meta.env.BASE_URL}assets/Image/DownlaodApp/IcOutlineAndroid.png`}
              alt=""
            />
          </button>
        </div>

        <img src={`${import.meta.env.BASE_URL}assets/Image/DownlaodApp/Group-75.svg`} className="w-50 hidden xl:block animate-sink animate-infinite" alt="" />
      </div>
    </div>
  );
}
