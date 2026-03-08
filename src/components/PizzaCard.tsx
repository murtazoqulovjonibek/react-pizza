// From Home

import { useState } from "react";
import type { Pizza, CartItem } from "../types";

type Props = {
  item: Pizza;
  addToCart: (item: CartItem) => void;
};

const pizzaTypes = ["тонкое", "традиционное"];
const pizzaSizes = [26, 30, 40];

const SIZE_PRICE_MAP: Record<number, number> = {
  26: 0,
  30: 120,
  40: 250,
};

const PizzaCard = ({ item, addToCart }: Props) => {
  const [activeType, setActiveType] = useState<number>(item.types[0]);
  const [activeSize, setActiveSize] = useState<number>(item.sizes[0]);

  const finalPrice = item.price + SIZE_PRICE_MAP[activeSize];

  return (
    <div className="w-70 hover:-translate-y-1 hover:shadow-xl transition-all duration-300 rounded-xl shadow-xl p-2">
      <img className="w-full h-65 object-contain" src={item.imageUrl} alt={item.title} />

      <div className="flex flex-col gap-4">
        <p className="text-[18px] font-extrabold text-center">{item.title}</p>

        <div className="bg-[#F3F3F3] rounded-xl p-1 flex gap-1">
          {pizzaTypes.map((type, index) => {
            const disabled = !item.types.includes(index);
            return (
              <button key={type} disabled={disabled} onClick={() => setActiveType(index)}
                className={`flex-1 cursor-pointer py-1 rounded-lg text-[14px] font-bold ${activeType === index && !disabled ? "bg-white shadow" : ""} ${disabled ? "text-gray-300 cursor-not-allowed" : "text-black"}`}>
                {type}
              </button>
            );
          })}
        </div>

        <div className="bg-[#F3F3F3] rounded-xl p-1 flex gap-1">
          {pizzaSizes.map(size => {
            const disabled = !item.sizes.includes(size);
            return (
              <button key={size} disabled={disabled} onClick={() => setActiveSize(size)}
                className={`flex-1 cursor-pointer py-1 rounded-lg text-[14px] font-bold  ${activeSize === size && !disabled ? "bg-white shadow" : ""} ${disabled ? "text-gray-300 cursor-not-allowed" : "text-black"}`}>
                {size} см
              </button>
            );
          })}
        </div>

        <div className="flex justify-between items-center">
          <p className="text-[22px] font-bold">
            от {finalPrice} ₽
          </p>

          <button onClick={() =>addToCart({ ...item, quantity: 1, types: activeType, sizes: activeSize, price: finalPrice, })}
            className="rounded-[30px] hover:bg-[#EB5A1E] hover:text-white transition-all cursor-pointer text-[#EB5A1E] font-bold w-38.75 h-10 border border-[#EB5A1E]">
            + Добавить
          </button>
        </div>
      </div>
    </div>
  );
};

export default PizzaCard;
