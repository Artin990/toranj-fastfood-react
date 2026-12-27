import { useNavigate } from "react-router-dom";

export default function NotFound() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-[#F4F4F4] flex flex-col items-center justify-center px-4">
      <div className="relative select-none mb-6 animate-fade-in-up">
        <span
          className="text-[160px] peyda-black leading-none text-[#A90E06] opacity-10"
          aria-hidden="true"
        >
          ۴۰۴
        </span>
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-6xl animate-bounce">🍽️</span>
        </div>
      </div>

      <h1 className="text-2xl peyda-black text-gray-800 mb-2">
        صفحه‌ای پیدا نشد!
      </h1>
      <p className="text-[#686868] peyda-regular text-center max-w-xs mb-8 leading-7">
        به نظر می‌رسه این صفحه مثل آخرین ساندویچ — قبلاً برداشته شده! 😄
      </p>

      <div className="flex flex-col sm:flex-row gap-3">
        <button
          onClick={() => navigate("/")}
          className="bg-[#A90E06] text-white px-8 py-3 rounded-xl peyda-med text-sm
            hover:bg-red-800 cursor-pointer duration-300 hover:scale-105"
        >
          برگشت به خانه
        </button>
        <button
          onClick={() => navigate(-1)}
          className="bg-white text-[#A90E06] border-2 border-[#A90E06] px-8 py-3 rounded-xl
            peyda-med text-sm hover:bg-red-50  cursor-pointer duration-300 hover:scale-105"
        >
          صفحه قبلی
        </button>
      </div>
    </div>
  );
}
