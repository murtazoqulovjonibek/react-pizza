// From App

import { useEffect, useState } from "react"
import PizzaCard from "../components/PizzaCard"
import type { CartItem, Pizza } from "../types"
import Filter from "../components/filter"

type HomeProps = {
  addToCart: (item: CartItem) => void
  pizzas: Pizza[]
  getPizzas: () => void
}

const Home = ({ addToCart, pizzas, getPizzas }: HomeProps) => {
  const CATEGORY_NAMES: Record<number, string> = {
    0: "Все пиццы",
    1: "Мясные пиццы",
    2: "Вегетарианская пицца",
    3: "Гриль",
    4: "Острые пиццы",
    5: "Закрытые пиццы",
  }


  const [activeCategory, setActiveCategory] = useState<number>(0)

  useEffect(() => {
    getPizzas()
  }, [])

  const filteredPizzas = activeCategory === 0 ? pizzas : pizzas.filter(pizza => pizza.category === activeCategory)

  return (
    <div className="max-w-337.5 mx-auto mt-8 px-4">
      <Filter activeCategory={activeCategory} setActiveCategory={setActiveCategory} />

      <h1 className="text-[32px] font-bold mt-6">
        {CATEGORY_NAMES[activeCategory]}
      </h1>

      <div className="flex flex-wrap gap-15.5 mt-7">
        {filteredPizzas.map(item => (
          <PizzaCard key={item.id} item={item} addToCart={addToCart} />
        ))}
      </div>
    </div>
  )
}

export default Home