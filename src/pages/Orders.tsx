import { useEffect, useState } from "react";
import type { Order, OrderItem } from "../types";
import { collection, doc, getDocs, updateDoc } from "firebase/firestore";
import { db } from "../firebase/firebase.config";

const Orders = () => {
    const [orders, setOrders] = useState<Order[]>([]);

    async function getOrders() {
        try {
            const querySnapshot = await getDocs(collection(db, "orders"));

            const ordersData: Order[] = querySnapshot.docs.map(doc => ({
            id: doc.id,
            ...(doc.data() as Omit<Order, "id">)
            }));

            setOrders(ordersData);
        } catch (error) {
            console.error("Orders olishda xatolik:", error);
        }
    }

    async function updateOrderStatus(id: string, status: Order["status"]) {
        try {
            const orderRef = doc(db, "orders", id);

            await updateDoc(orderRef, { status: status });

            getOrders();
        } catch (error) {
            console.error("Order status o‘zgartirishda xatolik:", error);
        }
    }

    useEffect(() => {
        getOrders()
    }, []);

    return (
        <div className="w-full p-6 h-full">
            <h1 className="text-2xl font-bold">📦 Buyurtmalar</h1>

            {orders.length === 0 && (
                <p className="text-gray-500">Buyurtmalar yo‘q</p>
            )}

            <div className="flex flex-wrap h-143.75 pb-5 pt-6 overflow-y-auto gap-6">
                {orders.filter(order => order.status !== 'delivered').map(order => (
                    <div key={order.id} className="w-95 h-100 hover:-translate-y-1 duration-300 bg-white border rounded-2xl p-5 shadow hover:shadow-lg transition">
                        <span className="font-bold">CUSTOMER</span>
                        <div className="flex flex-col border-b pb-4 mt-2 mb-2 gap-2">
                            <p className="font-bold text-gray-500">👤: {order.customer.name}</p>
                            <p className="font-bold text-gray-500">📞: {order.customer.phone}</p>
                            <p className="font-bold text-gray-500">📍: {order.customer.address}</p>
                        </div>

                        <span className="font-bold">ITEMS</span>
                        <div className="space-y-1 overflow-y-auto h-13 mt-2 mb-2 border-b pb-4">
                            {order.items.map((item: OrderItem) => (
                                <div key={`${item.id}-${item.sizes}`} className="flex justify-between text-sm">
                                    <span>{item.title} × {item.quantity}</span>
                                    <span className="font-medium">{item.price * item.quantity} ₽</span>
                                </div>
                            ))}
                        </div>

                        <span className="font-bold">TOTAL PRICE</span>
                        <div className="flex h-8 items-center justify-between">
                            <div className="mt-1.5 gap-3 flex justify-between items-center">
                                <span className="text-[16px] text-gray-500">Umumiy summa:</span>
                                <span className="text-lg font-bold">{order.totalPrice} ₽</span>
                            </div>

                            <div className="mt-0.5 w-23 h-7 items-center justify-center flex">
                                <span className={`inline-block px-3 py-1 rounded-full text-sm font-semibold
                                    ${order.status === "delivered" && "bg-green-600 text-white"}
                                    ${order.status === "processing" && "bg-blue-600 text-white"}
                                    ${order.status === "pending" && "bg-yellow-600 text-white"}
                                    ${order.status === "cancelled" && "bg-red-600 text-white"}
                                    `}>
                                        {order.status}
                                </span>
                            </div>
                        </div>
                        
                        <div className="mt-5">
                            {order.status !== "delivered" && order.status !== "cancelled" && (
                                <div className="flex gap-3 mt-4">
                                    <button onClick={() => updateOrderStatus(order.id, "delivered")} className="px-4 cursor-pointer py-2 rounded-lg bg-green-600 text-white font-semibold">
                                        Mark as Delivered
                                    </button>

                                    <button onClick={() => updateOrderStatus(order.id, "cancelled")} className="px-4 cursor-pointer py-2 rounded-lg bg-red-600 text-white font-semibold">
                                        Cancel Order
                                    </button>
                                </div>
                            )}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Orders;