import { useState } from "react";
import { useAuth } from "../../Context/AuthContext";

export default function LoginModal() {
  const { showLogin, closeLogin, login } = useAuth();
  const [step, setStep] = useState(1);
  const [phone, setPhone] = useState("");
  const [otp, setOtp] = useState("");
  const [generatedOtp, setGeneratedOtp] = useState("");
  const [error, setError] = useState("");

  if (!showLogin) return null;

  const handleSendOtp = () => {
    if (phone.length !== 11 || !phone.startsWith("09")) {
      setError("شماره موبایل معتبر نیست");
      return;
    }
    const code = Math.floor(1000 + Math.random() * 9000).toString();
    setGeneratedOtp(code);
    setError("");
    setStep(2);
  };

  const handleVerifyOtp = () => {
    if (otp === generatedOtp) {
      login(phone);
      closeLogin();
      setStep(1);
      setPhone("");
      setOtp("");
      setError("");
    } else {
      setError("کد وارد شده اشتباه است");
    }
  };

  const handleClose = () => {
    closeLogin();
    setStep(1);
    setPhone("");
    setOtp("");
    setError("");
  };

  return (
    <>
      <div onClick={handleClose} className="fixed inset-0 bg-black/50 z-40" />

      <div
        className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2
          bg-white rounded-2xl p-8 z-50 w-96 shadow-xl flex flex-col gap-5"
      >
        <div className="flex justify-between items-center">
          <h2 className="text-xl peyda-bold text-gray-800">
            {step === 1 ? "ورود به حساب" : "تایید شماره"}
          </h2>
          <button
            onClick={handleClose}
            className="text-gray-400 duration-300 hover:text-red-800 cursor-pointer text-lg"
          >
            ✕
          </button>
        </div>

        <hr className="opacity-10" />

        {step === 1 ? (
          <div className="flex flex-col gap-4">
            <p className="text-[13px] text-[#686868]">
              شماره موبایل خود را وارد کنید
            </p>
            <input
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="09123456789"
              maxLength={11}
              className="border border-gray-200 rounded-xl px-4 py-3 text-sm outline-none
                focus:border-[#A90E06] transition-colors tracking-widest"
            />
            {error && <span className="text-red-500 text-[12px]">{error}</span>}
            <button
              onClick={handleSendOtp}
              className="bg-[#A90E06] text-white py-3 rounded-xl peyda-med
                hover:bg-red-800  cursor-pointer duration-300 hover:scale-103"
            >
              ارسال کد تایید
            </button>
          </div>
        ) : (
          <div className="flex flex-col gap-4">
            <p className="text-[13px] text-[#686868]">
              کد ارسال شده به{" "}
              <span className="peyda-bold text-gray-700">{phone}</span> را وارد
              کنید
            </p>

            <div className="bg-[#F4F4F4] rounded-xl px-4 py-2 text-center">
              <span className="text-[12px] text-[#686868]">کد تست: </span>
              <span className="peyda-bold text-[#A90E06] tracking-widest">
                {generatedOtp}
              </span>
            </div>

            <input
              type="tel"
              value={otp}
              onChange={(e) => setOtp(e.target.value)}
              placeholder="- - - -"
              maxLength={4}
              className="border border-gray-200 rounded-xl px-4 py-3 text-sm outline-none
                focus:border-[#A90E06] transition-colors text-center tracking-widest text-lg"
            />
            {error && <span className="text-red-500 text-[12px]">{error}</span>}
            <button
              onClick={handleVerifyOtp}
              className="bg-[#A90E06] text-white py-3 rounded-xl peyda-med
                hover:bg-red-800  cursor-pointer duration-300 hover:scale-103"
            >
              تایید و ورود
            </button>
            <button
              onClick={() => {
                setStep(1);
                setError("");
              }}
              className="text-[#686868] text-[13px] cursor-pointer hover:text-[#A90E06] transition-colors"
            >
              ویرایش شماره
            </button>
          </div>
        )}
      </div>
    </>
  );
}
