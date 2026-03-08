// From App

import { Link, useNavigate } from 'react-router-dom';
import navbar from '../assets/Navbar.png'
import korzina from '../assets/korzina.svg'
import { useState } from 'react';
import Rodal from 'rodal';
import { useAuth } from '../context/UseAuth';

const Navbar = ({ totalItems,totalPrice }: { totalItems:number,totalPrice:number }) => {
    const [isOpen, setIsOpen] = useState<boolean>(false)
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [validationError,setValidationError] = useState('')

    const navigate = useNavigate()
    const { login,loading,error } = useAuth()

    async function handleSubmit(e: React.FormEvent){
        e.preventDefault()
        setValidationError('')

        if (!email || !password) {
            setValidationError('Email and password are required')
            return
        }

        const success = await login(email, password)
        
        if (success) {
            setIsOpen(false)
            navigate('/dashboard')
        }
    }

    return (
        <nav className='w-full border-b border-gray-100 h-20 bg-white'>
            <div className='max-w-350 flex items-center justify-between h-full mx-auto'>
                <Link to={'/'}><img src={navbar} className='w-79 h-12 object-contain' alt="" /></Link>
                
                <div className='flex gap-5'>
                    <button onClick={() => setIsOpen(!isOpen)} className='py-2 cursor-pointer flex hover:-translate-y-1 duration-300 items-center font-bold px-5 text-white rounded-[30px] justify-center gap-2 h-10.5 bg-[#fe5f1e]'>Login to admin page</button>

                    <Link to={'/cart'} className='w-37.5 flex hover:-translate-y-1 duration-300 rounded-[30px] justify-center gap-2 h-10.5 bg-[#FE5F1E]'>
                        <div className='text-white items-center flex gap-1.5 font-bold'>
                            {totalPrice} ₽
                        </div>

                        <span className='text-[#FFFFFF40] items-center text-[30px] flex mb-1 font-thin'>|</span>

                        <div className='text-white items-center flex gap-1.5 font-bold'>
                            <img className='w-4 h-4' src={korzina} alt="no img" />
                            {totalItems}
                        </div>
                    </Link>
                </div>
            </div>

            <Rodal visible={isOpen} onClose={(() => setIsOpen(!isOpen))} className='bg-white' customStyles={{width: "600px", minHeight: "600px", borderRadius: "15px",}}>
                <div className="flex justify-center items-center h-full rounded-2xl">
                    <form onSubmit={handleSubmit} className="bg-black min-h-100 p-5 rounded-xl w-100 space-y-4 shadow-lg">
                        <div>
                            <h1 className="text-2xl mb-1.5 text-white font-bold text-center">Welcome Back</h1>
                            <p className="text-gray-400 text-[12px] text-center">Sign in to your dashboard</p>
                        </div>
                        <span className="text-white">Email</span>
                        <input type="text" className="border-2 border-gray-500 mt-3 py-3 text-white w-full rounded-lg p-2" placeholder="enter your email" value={email} onChange={e => setEmail(e.target.value)}/>   
                        <span className="text-white">Password</span>
                        <input type="text" className="border-2 border-gray-500 py-3 text-white mt-3 w-full rounded-lg p-2" placeholder="enter your password" value={password} onChange={e => setPassword(e.target.value)}/>
                        
                        {(error || validationError) ? (
                            <div className="border-red-800 rounded-lg border-2 py-2.5 text-[#c57575] text-sm px-2 bg-[#4e2222]">{error || validationError}</div>
                        ): null}
                        
                        <button className="w-full hover:-translate-y-1 duration-300 cursor-pointer hover:bg-gray-200 bg-white text-black mt-9 rounded-lg py-3 font-bold transition-all" disabled={loading}>{loading ? 'Checking' : 'Sign in'}</button>
                    </form>
                </div>
            </Rodal>
        </nav>
    );
}

export default Navbar;