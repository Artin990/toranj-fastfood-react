export default function FoodSelectionCard({ icon, title, onClick, isActive }) {
  return (
    
    <div
      onClick={onClick}
      className={` flex flex-col items-center justify-center duration-300  ${isActive ? "bg-[#A90E06] text-white animate-pulse scale-105 shadow-sm shadow-red-800" : "bg-white text-[#686868] border-transparent"} rounded-lg w-37.5 h-25 xl:w-45 xl:h-30 shadow-m  hover:cursor-pointer `}
    >
      <span className="text-3xl">{icon}</span>
      <h2 className={`peyda-bold `}>{title}</h2>
    </div>
  );
}
