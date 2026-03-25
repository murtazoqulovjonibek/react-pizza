// From App

import { useEffect, useState } from "react"
import type { Pizza } from "../types"
import { useNavigate, useOutletContext } from "react-router-dom"
import { collection, deleteDoc, doc, getDocs } from "firebase/firestore"
import { db } from "../firebase/firebase.config"

const Home = () => {
  const [pizzas, setPizzas] = useState<Pizza[]>([])

  const navigate = useNavigate()

  const { search } = useOutletContext<{ search: string }>()

  async function getPizza() {
    try {
      const querySnapshot = await getDocs(collection(db, "pizzas"))
      const pizzasData: Pizza[] = querySnapshot.docs.map(doc => ({ ...(doc.data() as Omit<Pizza, 'id'>), id: doc.id }))
      setPizzas(pizzasData)
    } catch (error) {
      console.error("Pizza yuklashda xato:", error)
    }
  }

  const filteredPizzas = pizzas.filter(pizza =>
    pizza.title.toLowerCase().includes(search.toLowerCase())
  )

  useEffect(() => {
    getPizza()
  }, [])

  async function deletePizza(id: string) {
    try {
      await deleteDoc(doc(db, "pizzas", id))
      setPizzas(prev => prev.filter(pizza => pizza.id !== id))
    } catch (error) {
      console.error("Pizza o‘chirishda xato:", error)
    }
  }
  return (
    <div className="w-full h-155.75 mx-auto mt-8 px-4">
      <div className="flex items-center justify-between h-full flex-wrap gap-8.5 overflow-y-auto mt-7">
        {filteredPizzas.map(item => (
          <div key={item.id} className="w-65 hover:-translate-y-1 hover:shadow-xl transition-all duration-300 rounded-xl shadow-xl">
            <img className="w-full mt-2 h-65 object-contain" src={item.imageUrl} alt={item.title} />

            <div className="flex flex-col p-2">
              <p className="text-[18px] font-extrabold text-center">{item.title}</p>

              <div className="flex flex-col mb-4 justify-between items-center">
                <p className="text-[22px] text-[#EB5A1E] text-center font-bold">от {item.price} ₽</p>
              </div>

              <div className="flex justify-between">
                <button onClick={() => deletePizza(item.id)} className="rounded-[30px] hover:bg-[#eb1e1e] hover:text-white transition-all duration-300 cursor-pointer text-[#eb1e1e] font-bold w-30 h-10 border border-[#eb1e1e]">удалить</button>
                <button onClick={() => navigate(`/edit/${item.id}`)} className="rounded-[30px] hover:bg-[#eb551e] hover:text-white transition-all duration-300 cursor-pointer text-[#eb551e] font-bold w-35 h-10 border border-[#eb551e]">редактировать</button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Home