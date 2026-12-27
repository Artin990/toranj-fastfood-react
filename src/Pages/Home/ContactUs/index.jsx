export default function ContactUs() {
  return (
    <div className="timeline-view flex flex-col gap-12 my-[5%] shadow-m animate-fade-in-up animate-range-[entry_10%_contain_10%]">
      <div className="flex items-center justify-center mt-[5%] gap-4 sm:gap-8 lg:gap-12 px-4 ">
        <div className="flex-1 border-t border-dashed border-gray-400"></div>
        <h2 className="text-[clamp(18px,3vw,28px)] peyda-bold opacity-70 shrink-0">
          راه های ارتباطی با ترنج
        </h2>
        <div className="flex-1 border-t border-dashed border-gray-400"></div>
      </div>
      <div className="grid sm:w-[95%] sm:mx-auto grid-cols-2 xl:grid-cols-4 gap-4 px-4 lg:px-0 peyda-med timeline-view animate-fade-in-up animate-range-[entry_35%_contain_40%]">
        <div className="group bg-white rounded-2xl flex items-center gap-2 lg:gap-3 py-5 px-4 lg:py-8 lg:px-8 duration-600 cursor-pointer hover:bg-[#A90E06]  hover:scale-104 hover:shadow-lg">
          <img
            className="w-8 lg:w-12 red-icon"
            src={`${import.meta.env.BASE_URL}assets/Image/ContactUs/MdiTelegram.svg`}
            alt=""
          />
          <div>
            <h2 className="text-[#5D4F4C] text-[14px] lg:text-base group-hover:text-white">
              در
              <span className="text-[18px] lg:text-[26px] peyda-bold text-[#A90E06] group-hover:text-white">
                تلگرام
              </span>
            </h2>
            <span className="text-[#5D4F4C] text-[12px] lg:text-base group-hover:text-white">
              ترنج را دنبال کنید
            </span>
          </div>
          <div className="bg-[#F4F4F4] rounded-[10px] p-1 mr-auto hidden lg:block">
            <img
              className="w-6 red-icon-arrow"
              src={`${import.meta.env.BASE_URL}assets/Image/ContactUs/MaterialSymbolsKeyboardDoubleArrowLeftRounded.svg`}
              alt=""
            />
          </div>
        </div>

        <div className="group bg-white rounded-2xl flex items-center gap-2 lg:gap-3 py-5 px-4 lg:py-8 lg:px-8 duration-600 cursor-pointer hover:bg-[#A90E06] hover:scale-104 hover:shadow-lg">
          <img
            className="w-8 lg:w-12 red-icon"
            src={`${import.meta.env.BASE_URL}assets/Image/ContactUs/MynauiBrandInstagram.svg`}
            alt=""
          />
          <div>
            <h2 className="text-[#5D4F4C] lg:text-[14px] lg:text-base group-hover:text-white">
              در
              <span className="text-[18px] lg:text-[26px] peyda-bold text-[#A90E06] group-hover:text-white">
                اینستاگرام
              </span>
            </h2>
            <span className="text-[#5D4F4C] text-[12px] lg:text-base group-hover:text-white">
              ترنج را دنبال کنید
            </span>
          </div>
          <div className="bg-[#F4F4F4] rounded-[10px] p-1 mr-auto hidden lg:block">
            <img
              className="w-6 red-icon-arrow"
              src={`${import.meta.env.BASE_URL}assets/Image/ContactUs/MaterialSymbolsKeyboardDoubleArrowLeftRounded.svg`}
              alt=""
            />
          </div>
        </div>

        <div className="group bg-white rounded-2xl flex items-center gap-2 lg:gap-3 py-5 px-4 lg:py-8 lg:px-8 duration-600 cursor-pointer hover:bg-[#A90E06] hover:scale-104 hover:shadow-lg">
          <img
            className="w-8 lg:w-12 red-icon"
            src={`${import.meta.env.BASE_URL}assets/Image/ContactUs/MingcuteSocialXLine.svg`}
            alt=""
          />
          <div>
            <h2 className="text-[#5D4F4C] text-[14px] lg:text-base group-hover:text-white">
              در
              <span className="text-[18px] lg:text-[26px] peyda-bold text-[#A90E06] group-hover:text-white">
                ایکس
              </span>
            </h2>
            <span className="text-[#5D4F4C] text-[12px] lg:text-base group-hover:text-white">
              ترنج را دنبال کنید
            </span>
          </div>
          <div className="bg-[#F4F4F4] rounded-[10px] p-1 mr-auto hidden lg:block">
            <img
              className="w-6 red-icon-arrow"
              src={`${import.meta.env.BASE_URL}assets/Image/ContactUs/MaterialSymbolsKeyboardDoubleArrowLeftRounded.svg`}
              alt=""
            />
          </div>
        </div>

        <div className="group bg-white rounded-2xl flex items-center gap-2 lg:gap-3 py-5 px-4 lg:py-8 lg:px-8 duration-600 cursor-pointer hover:bg-[#A90E06] hover:scale-104 hover:shadow-lg">
          <img
            className="w-8 lg:w-12 red-icon rounded-sm"
            src={`${import.meta.env.BASE_URL}assets/Image/ContactUs/IcTwotoneWhatsapp.svg`}
            alt=""
          />
          <div>
            <h2 className="text-[#5D4F4C] text-[14px] lg:text-base group-hover:text-white">
              در
              <span className="text-[18px] lg:text-[26px] peyda-bold text-[#A90E06] group-hover:text-white">
                واتس اپ
              </span>
            </h2>
            <span className="text-[#5D4F4C] text-[12px] lg:text-base group-hover:text-white">
              ترنج را دنبال کنید
            </span>
          </div>
          <div className="bg-[#F4F4F4] rounded-[10px] p-1 mr-auto hidden lg:block">
            <img
              className="w-6 red-icon-arrow"
              src={`${import.meta.env.BASE_URL}assets/Image/ContactUs/MaterialSymbolsKeyboardDoubleArrowLeftRounded.svg`}
              alt=""
            />
          </div>
        </div>
      </div>
    </div>
  );
}
