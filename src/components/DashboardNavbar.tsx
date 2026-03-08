import { Link } from 'react-router-dom'
import navbar from '../assets/Navbar.png'
import { useState } from 'react'
import Rodal from 'rodal'
import { addDoc, collection } from 'firebase/firestore'
import { db } from '../firebase/firebase.config'
          
type DashboardNavbarProps = {
  getPizzas: () => void;
  setSearch: React.Dispatch<React.SetStateAction<string>>;
}

const DashboardNavbar = ({ getPizzas, setSearch }: DashboardNavbarProps) => {
    const [isOpen, setIsOpen] = useState(false)

    const [imageUrl, setImageUrl] = useState('')
    const [title, setTitle] = useState('')
    const [price, setPrice] = useState('')

    const [sizes, setSizes] = useState<number[]>([])
    const [types, setTypes] = useState<number[]>([])

    const toggleValue = (
        value: number,
        _state: number[],
        setState: React.Dispatch<React.SetStateAction<number[]>>
    ) => {
        setState(prev =>prev.includes(value) ? prev.filter(v => v !== value): [...prev, value])
    }

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()

        const data = {
            imageUrl,
            title,
            price: Number(price),
            sizes: sizes ?? [],
            types: types ?? [],
            rating: 0,
            category: 0
        }

        try {
            await addDoc(collection(db, "pizzas"), data)

            getPizzas?.()

            setImageUrl('')
            setTitle('')
            setPrice('')
            setSizes([])
            setTypes([])

            setIsOpen(false)

        } catch (error) {
            console.error("Xatolik:", error)
        }
    }


    return (
        <nav className='w-full border-b border-gray-100 h-20 bg-white'>
            <div className='max-w-350 flex items-center justify-between h-full mx-auto'>
                <Link to={'/'}>
                    <img src={navbar} className='w-79 h-12 object-contain' alt="no img" />
                </Link>
                
                <div className='w-220 flex justify-between'>
                    <input type="text" onChange={e => setSearch(e.target.value)} className='shadow-md w-100 focus:-translate-y-1 rounded-lg outline-0 p-2 hover:shadow-lg focus:shadow-lg transition-all duration-300'/>
                    <button onClick={() => setIsOpen(!isOpen)} className='py-2 cursor-pointer flex hover:-translate-y-1 duration-300 items-center font-bold px-5 text-white rounded-[30px] justify-center gap-2 h-10.5 bg-[#fe5f1e]'>Mahsulot Qo'shish</button>
                </div>
            </div>

            <Rodal visible={isOpen} onClose={() => setIsOpen(!isOpen)} className='bg-white' customStyles={{ width: "700px", minHeight: "700px", borderRadius: "15px" }}>
                <div className="flex justify-center items-center h-full rounded-2xl">
                    <form onSubmit={handleSubmit} className="min-h-130 p-5 rounded-xl w-130 space-y-4">

                        <span className="text-black">Rasm</span>
                        <input type="text" className="border-2 border-gray-500 mt-3 py-3 text-black w-full rounded-lg p-2" placeholder="Rasm" value={imageUrl} onChange={e => setImageUrl(e.target.value)}/>   

                        <span className="text-black">Mahsulot nomi</span>
                        <input type="text" className="border-2 border-gray-500 py-3 text-black mt-3 w-full rounded-lg p-2" placeholder="Mahsulot nomi" value={title} onChange={e => setTitle(e.target.value)}/>

                        <span className="text-black">Mahsulot hajmi</span>
                        <div className='border-2 border-gray-500 rounded-lg py-2 px-3 flex flex-col gap-3 mt-3'>
                            {[26, 30, 40].map(size => (
                                <div key={size} className='flex items-center gap-3'>
                                    <input type="checkbox" className='w-5 cursor-pointer h-5' checked={sizes.includes(size)} onChange={() => toggleValue(size, sizes, setSizes)}/>
                                    <label className='cursor-pointer'>{size}</label>
                                </div>
                            ))}
                        </div>

                        <span className="text-black">Mahsulot turi</span>
                        <div className='border-2 flex flex-col gap-3 border-gray-500 rounded-lg py-2 px-3 mt-3'>
                            {[2, 1].map(type => (
                                <div key={type} className='flex items-center gap-3'>
                                    <input type="checkbox" className='w-5 cursor-pointer h-5' checked={types.includes(type)} onChange={() => toggleValue(type, types, setTypes)}/>
                                    <label className='cursor-pointer'>{type}</label>
                                </div>
                            ))}
                        </div>  

                        <span className="text-black">Narxi</span>
                        <input type="text" placeholder="Mahsulot narxi" className="border-2 border-gray-500 py-3 text-black mt-3 w-full rounded-lg p-2" value={price} onChange={e => setPrice(e.target.value)}/>                  

                        <button className="w-full hover:-translate-y-1 duration-300 hover:bg-black hover:text-white cursor-pointer bg-gray-200 text-black mt-4 rounded-lg py-3 font-bold transition-all">Qo'shish</button>
                    </form>
                </div>
            </Rodal>
        </nav>
    )
}

export default DashboardNavbar
