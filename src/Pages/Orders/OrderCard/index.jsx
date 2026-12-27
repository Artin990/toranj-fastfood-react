export default function OrderCard({ item, date, status }) {
  return (
    <div className="flex flex-col sm:flex-row justify-between w-full gap-3 sm:gap-0 sm:items-center px-3 sm:px-5 py-3 shadow-xs rounded-xl animate-fade-in-up">
      <div className="flex items-center gap-3">
        <img
          className="w-18 h-18 sm:w-25 sm:h-25 rounded-xl bg-[#F4F4F4] shrink-0 p-2 sm:p-3 object-contain"
          src={item.image}
          alt={item.title}
        />
        <div className="flex flex-col gap-0.5 min-w-0">
          <h3 className="peyda-black text-[16px] sm:text-[20px] truncate">{item.title}</h3>
          <p className="peyda-med opacity-70 text-[12px] sm:text-[14px] line-clamp-2">{item.description}</p>
          <span className="text-[11px] sm:text-[13px] text-[#686868]">
            تعداد: {item.quantity} |{" "}
            {((item.discount || item.price) * item.quantity).toLocaleString("fa-IR")} تومان
          </span>
        </div>
      </div>

      <div className="flex items-center justify-between sm:justify-end gap-4 sm:gap-10 pr-1 sm:pr-0">
        <div className="flex flex-col items-center gap-1">
          <div className="flex items-center">
            <img
              className="w-4 sm:w-5 gold-icon"
              src={`${import.meta.env.BASE_URL}assets/Icon/CatFood/MaterialSymbolsLightStarShineRounded.svg`}
              alt=""
            />
            <span className="text-[12px] sm:text-[14px] opacity-80">{item.rating}</span>
          </div>
          <span className="text-[12px] sm:text-[14px] opacity-80">{date}</span>
        </div>

        {status === "paid" ? (
          <span className="bg-green-100 text-green-500 text-[11px] sm:text-[13px] peyda-bold px-2.5 sm:px-3 py-1 rounded-full whitespace-nowrap">
            پرداخت شده
          </span>
        ) : (
          <span className="bg-yellow-100 text-yellow-600 text-[11px] sm:text-[13px] peyda-bold px-2.5 sm:px-3 py-1 rounded-full whitespace-nowrap">
            در انتظار پرداخت
          </span>
        )}
      </div>
    </div>
  );
}