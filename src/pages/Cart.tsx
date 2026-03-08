// From App

import type { CartItem } from "../types";
import korzina from '../assets/korzina1.png'
import trash from '../assets/trash.svg'
import { useNavigate } from "react-router-dom";
import Rodal from "rodal";
import { useState } from "react";
import emptyKorzina from '../assets/emptyKorzina.png'
import { addDoc, collection } from "firebase/firestore";
import { db } from "../firebase/firebase.config";

type CartProps = {
    cart: CartItem[];
    totalItems: number;
    totalPrice: number;
    clearCart: () => void;
    increment: (id: string, type: number, size: number) => void;
    decrement: (id: string, type: number, size: number) => void;
    removeItem: (id: string, type: number, size: number) => void;
}

const Cart = ({ cart, increment, decrement, totalItems, removeItem, clearCart, totalPrice }: CartProps) => {
    const [isOpen, setIsOpen] = useState<boolean>(false)
    const [name, setName] = useState("");
    const [address, setAddress] = useState("");
    const [phone, setPhone] = useState("");
    const navigate = useNavigate()

    const createOrder = async (order: any) => {
        try {
            const docRef = await addDoc(collection(db, "orders"), order);
            return { id: docRef.id, ...order };
        } catch (error) {
            console.error("Order yaratishda xatolik:", error);
            throw error;
        }
    };
    
    if (cart.length == 0) {
        return (
            <div className="w-137.5 mx-auto h-[86vh] flex flex-col justify-center items-center" style={{ paddingTop: '2rem' }}>
                <h2 className="text-[32px] font-bold">Корзина пустая 😕</h2>
                <p className="text-[18px] mb-10 text-[#777777] mt-3 text-center">Вероятней всего, вы не заказывали ещё пиццу.<br/> Для того, чтобы заказать пиццу, перейди на главную страницу.</p>
                <img className="w-75 mb-15 h-63.75" src={emptyKorzina} alt="" />
                <button onClick={back} className="w-52.75 h-12.5 hover:transform-[translateY(-4px)] transition-all duration-300 cursor-pointer hover:shadow-xl flex justify-center items-center rounded-[30px] text-white border-none shadow-[#282828] border bg-[#282828]">Вернуться назад</button>
            </div>
        )
    }

    function back() {
        navigate(-1)
    }

    async function save() {
    if (!name || !address || !phone) {
        alert("Barcha maydonlarni to‘ldiring!");
        return;
    }

    const orderData = {
        customer: { name, address, phone, },
        items: cart,
        totalPrice,
        createdAt: new Date().toISOString()
    };

    try {
        await createOrder(orderData);
        alert(`Rahmat, ${name}! Buyurtmangiz qabul qilindi ✅`);
        clearCart();
        setIsOpen(false);
        navigate("/");
    } catch (err) {
        console.error(err);
        alert("Xatolik yuz berdi ❌");
    }
    }

    return (
        <div className="w-full h-[83.495vh]">
            <div className="w-225 flex justify-between border-b border-[#F4F4F4] pb-5 mt-5 items-center mx-auto">
                <div className="flex items-center gap-4">
                    <img className="w-7.5 h-7.5"  src={korzina} alt="" />
                    <h1 className=" text-[32px] font-bold">Корзина</h1>
                </div>
                <button className="w-42.25 gap-1.5 flex items-center h-6.25">
                    <img src={trash} alt="" />
                    <span onClick={clearCart} className="text-[#B6B6B6] cursor-pointer">Очистить корзину</span>
                </button>
            </div>
            <ul className="w-225 h-90 overflow-y-auto mx-auto">
                {cart.map(item => (
                    <li key={item.id} className="w-full border-b border-[#F4F4F4] flex justify-between items-center h-30">
                        <div className="flex items-center gap-3">
                            <img src={item.imageUrl} className="w-20 h-20" alt="" />
                            <div>
                                <h1 className="text-[22px] font-bold">{item.title}</h1>
                            </div>
                        </div>
                        <div className="w-100 flex justify-between items-center h-full">
                            <div className="flex gap-3">
                                <button onClick={() => decrement(item.id, item.types, item.sizes)} className="w-8 h-8 hover:shadow-xl shadow-[#FE5F1E] flex justify-center items-center pb-2.5 text-5xl text-[#FE5F1E] border-[#FE5F1E] border-2 font-thin cursor-pointer rounded-[50%]">-</button>
                                <h1 className="text-[22px] font-bold">{item.quantity}</h1>
                                <button onClick={() => increment(item.id, item.types, item.sizes)} className="w-8 hover:shadow-xl shadow-[#FE5F1E] h-8 flex justify-center items-center text-3xl pb-1.5 text-[#FE5F1E] border-[#FE5F1E] border-2 font-medium cursor-pointer rounded-[50%]">+</button>
                            </div>
                            <span className="text-[22px] font-bold">{item.price} ₽</span>
                            <button onClick={() => removeItem(item.id, item.types, item.sizes)} className="w-8 h-8 flex justify-center hover:shadow-xl shadow-[#D7D7D7] items-center pb-1 text-[#D7D7D7] border-[#D7D7D7] border-2 font-medium rounded-[50%] cursor-pointer">x</button>                        
                        </div>
                    </li>
                ))}
            </ul>
            <div className="w-225 flex flex-col mt-5 justify-between h-30 mx-auto">
                <div className="flex justify-between">
                    <p className="text-[22px]">Всего пицц:<span className="font-bold text-[22px]"> {totalItems} шт</span></p>
                    <p className="text-[22px]">Сумма заказа:<span className="font-bold text-[#FE5F1E] text-[22px]"> {totalPrice} ₽</span></p>
                </div>
                <div className="flex justify-between">
                    <button onClick={back} className="w-52.75 hover:transform-[translateY(-4px)] transition-all duration-300 hover:shadow-xl flex justify-center items-center h-13.75 rounded-[30px] text-[#D3D3D3] shadow-[#D3D3D3] border cursor-pointer border-[#D3D3D3]">Вернуться назад</button>
                    <button onClick={() => setIsOpen(!isOpen)} className="w-52.75 hover:transform-[translateY(-4px)] hover:shadow-xl shadow-[#FE5F1E] flex justify-center items-center h-13.75 rounded-[30px] font-bold cursor-pointer transition-all duration-300 text-white bg-[#FE5F1E]">Оплатить сейчас</button>
                </div>
            </div>
            <Rodal visible={isOpen} onClose={(() => setIsOpen(!isOpen))} customStyles={{width: "460px", height: "328px", padding: "20px", borderRadius: "15px", paddingTop: '35px'}}>
                <input className="w-102 h-12 rounded-xl border p-2 border-[#D3D3D3] mb-3 outline-none" type="text" placeholder="введите свое имя: Jonibek" value={name} onChange={(e) => setName(e.target.value)}/>
                <input className="w-102 h-12 rounded-xl border p-2 border-[#D3D3D3] mb-3 outline-none" type="text" placeholder="введите свой адрес: Buxara" value={address} onChange={(e) => setAddress(e.target.value)}/>
                <input className="w-102 h-12 rounded-xl border p-2 border-[#D3D3D3] mb-10 outline-none" type="text" placeholder="Введите свой номер: +998 931234567" value={phone} onChange={(e) => setPhone(e.target.value)}/>
                <button onClick={save} className="w-full h-15 rounded-xl hover:transform-[translateY(-4px)] hover:shadow-xl shadow-[#FE5F1E] cursor-pointer transition-all duration-300 bg-[#FE5F1E] text-white font-bold">Платить</button>
            </Rodal>
        </div>
    );
}

export default Cart;

