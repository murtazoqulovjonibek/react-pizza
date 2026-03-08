import { useEffect, useState } from "react"
import { useParams, useNavigate } from "react-router-dom"
import { doc, getDoc, updateDoc } from "firebase/firestore"
import { db } from "../firebase/firebase.config"

const EditPizza = () => {
  const { id } = useParams()
  const navigate = useNavigate()

  const [title, setTitle] = useState("")
  const [price, setPrice] = useState("")
  const [imageUrl, setImageUrl] = useState("")

  const [sizes, setSizes] = useState<number[]>([])
  const [types, setTypes] = useState<number[]>([])

  const [category, setCategory] = useState(0)
  const [rating, setRating] = useState(0)

  // checkbox toggle
  const toggleValue = (
    value: number,
    setState: React.Dispatch<React.SetStateAction<number[]>>
  ) => {
    setState(prev =>
      prev.includes(value)
        ? prev.filter(v => v !== value)
        : [...prev, value]
    )
  }

    // eski data olish
    useEffect(() => {
        async function fetchPizza() {
            if (!id) return

            const docRef = doc(db, "pizzas", id)
            const docSnap = await getDoc(docRef)

            if (docSnap.exists()) {
            const data: any = docSnap.data()

            setTitle(data.title)
            setPrice(String(data.price))
            setImageUrl(data.imageUrl)
            setSizes(data.sizes || [])
            setTypes(data.types || [])
            setCategory(data.category ?? 0)
            setRating(data.rating ?? 0)
            }
        }

        fetchPizza()
    }, [id])

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()

        if (!id) return

        try {
            const pizzaRef = doc(db, "pizzas", id)
            await updateDoc(pizzaRef, { title, price: Number(price), imageUrl, sizes, types, category, rating })
            navigate("/dashboard/products")

        } catch (error) {
            console.error("Pizza update xato:", error)
        }
    }

    return (
        <div className="flex justify-center items-center w-full h-screen">
            <form onSubmit={handleSubmit} className="p-5 h-full w-full flex flex-col items-center space-y-4">
                <div className="flex gap-10">
                    <div className="flex w-130 flex-col">
                        <div>
                            <span>Mahsulot rasmi</span>
                            <input className="border-2 font-bold text-gray-500 border-gray-500 mt-1 py-3 w-full rounded-lg p-2" value={imageUrl} onChange={e => setImageUrl(e.target.value)}/>
                        </div>

                        <div>
                            <div className="mt-3">
                                <span>Mahsulot nomi</span>
                                <input className="border-2 font-bold text-gray-500 border-gray-500 mt-1 py-3 w-full rounded-lg p-2" value={title} onChange={e => setTitle(e.target.value)}/>
                            </div>

                            <div className="mt-3">
                                <span>Mahsulot narxi</span>
                                <input className="border-2 border-gray-500 py-3 mt-1 font-bold text-gray-500 w-full rounded-lg p-2" value={price} onChange={e => setPrice(e.target.value)}/>
                            </div>
                        </div>
                    </div>

                    <div className="flex w-80 flex-col justify-between">
                        <div>
                            <span>Mahsulot hajmi</span>
                            <div className="border-2 border-gray-500 mt-1 py-3 flex flex-col gap-2 text-black w-full rounded-lg p-2">
                                {[26, 30, 40].map(size => (
                                    <label key={size} className="flex gap-3 items-center font-bold text-gray-500">
                                        <input type="checkbox" className="w-4 h-4" checked={sizes.includes(size)} onChange={() => toggleValue(size, setSizes)}/>
                                        {size}
                                    </label>
                                ))}
                            </div>
                        </div>

                        <div>
                            <span>Mahsulot turi</span>
                            <div className="border-2 border-gray-500 rounded-lg p-3 mt-1 space-y-2">
                                {[0, 1].map(type => (
                                    <label key={type} className="flex gap-3 font-bold text-gray-500 items-center">
                                        <input type="checkbox" className="w-4 h-4 border-2" checked={types.includes(type)} onChange={() => toggleValue(type, setTypes)}/>{type === 0 ? "Thin" : "Traditional"}
                                    </label>
                                ))}
                            </div>
                        </div>
                    </div>

                    <div className="flex w-130 flex-col justify-between">
                        <div>
                            <span>Category</span>
                            <select className="border-2 mt-1 border-gray-500 w-full px-4 py-6 font-bold text-gray-500 rounded-lg" value={category} onChange={e => setCategory(Number(e.target.value))}>
                                <option value={1}>Мясные</option>
                                <option value={2}>Вегетарианская</option>
                                <option value={3}>Гриль</option>
                                <option value={4}>Острые</option>
                                <option value={5}>Закрытые</option>
                            </select>
                        </div>

                        <div>
                            <span className="mt-5">Rating</span>
                            <select className="border-2 border-gray-500 text-gray-500 px-4 py-6 font-bold text-2xl mt-1 w-full rounded-lg" value={rating} onChange={e => setRating(Number(e.target.value))}>
                                <option value={0}>0</option>
                                <option value={1}>1</option>
                                <option value={2}>2</option>
                                <option value={3}>3</option>
                                <option value={4}>4</option>
                                <option value={5}>5</option>
                                <option value={6}>6</option>
                                <option value={7}>7</option>
                                <option value={8}>8</option>
                                <option value={9}>9</option>
                                <option value={10}>10</option>
                            </select>
                        </div>
                    </div>
                </div>

                <button className="w-100 bg-gray-200 py-3 hover:transform-[translateY(-4px)] hover:shadow-lg shadow-black cursor-pointer transition-all duration-300 mt-7 rounded-lg font-bold hover:bg-black hover:text-white">Saqlash</button>
            </form>
        </div>
    )
}

export default EditPizza