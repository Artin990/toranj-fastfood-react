import { useState } from "react";
import FoodSelectionCard from "./FoodSelectionCard";
import CatCard from "./CatCard";
import { useShop } from "../../../Context/ShopContext";
import Loader from "../../../Components/Loader";
import notify from "../../../Utils/notify";

export default function CatergoryList() {
  const { products, category, Loading } = useShop();
  const [activeCat, setActiveCat] = useState(null);

  const active = activeCat ?? category[0];

  const selectedCat = products.filter(
    (item) => item.categorySlug === active?.slug,
  );

  const catCard = category?.map((ct) => (
    <FoodSelectionCard
      key={ct.id}
      title={ct.name}
      icon={ct.icon}
      isActive={active?.id === ct.id}
      onClick={() => setActiveCat(ct)}
    />
  ));

  const prCard = selectedCat?.map((pr) => (
    <CatCard
      key={pr.id}
      product={pr}
      title={pr.title}
      description={pr.description}
      rate={pr.rating}
      price={pr.price}
      duration={pr.prepTime}
      discount={pr.discount || ""}
      discountPercentage={pr.discountPercent || ""}
      image={pr.image}
    />
  ));

  return (
    <div className="timeline-view animate-fade-in-up animate-range-[entry_10%_contain_10%]">
      <div className="flex items-center justify-center mt-[5%] gap-4 sm:gap-8 lg:gap-12 px-4">
        <div className="flex-1 border-t border-dashed border-gray-400"></div>
        <h2 className="text-[clamp(18px,3vw,28px)] peyda-bold opacity-70 shrink-0">
          منو
        </h2>
        <div className="flex-1 border-t border-dashed border-gray-400"></div>
      </div>
      <div className="flex flex-wrap items-center gap-4 my-[5%] justify-center">
        {catCard}
      </div>
      <div
        className={`grid-cols-1 sm:grid-cols-2 md:grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-5 w-[90%] mx-auto  ${Loading ? "flex justify-center" : "grid"}`}
      >
        {Loading ? <Loader /> : prCard}
      </div>
    </div>
  );
}