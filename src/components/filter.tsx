// From Home

type FilterProps = {
  activeCategory: number
  setActiveCategory: (id: number) => void
}

const Filter = ({ activeCategory, setActiveCategory }: FilterProps) => {
  return (
    <div className='w-full flex gap-2 h-12.5'>
      <button onClick={() => setActiveCategory(0)} className={`rounded-[30px] cursor-pointer hover:shadow-xl font-bold w-[82.10525512695312px] transition-all duration-300 h-full ${activeCategory === 0 ? 'bg-black text-white' : 'bg-[#F9F9F9]'}`}>Все</button>
      <button onClick={() => setActiveCategory(1)} className={`rounded-[30px] cursor-pointer hover:shadow-xl font-bold w-[132.631591796875px] transition-all duration-300 h-full ${activeCategory === 1 ? 'bg-black text-white' : 'bg-[#F9F9F9]'}`}>Мясные</button>
      <button onClick={() => setActiveCategory(2)} className={`rounded-[30px] cursor-pointer hover:shadow-xl font-bold w-[195.78948974609375px] transition-all duration-300 h-full ${activeCategory === 2 ? 'bg-black text-white' : 'bg-[#F9F9F9]'}`}>Вегетарианская</button>
      <button onClick={() => setActiveCategory(3)} className={`rounded-[30px] cursor-pointer hover:shadow-xl font-bold w-[107.36839294433594px] transition-all duration-300 h-full ${activeCategory === 3 ? 'bg-black text-white' : 'bg-[#F9F9F9]'}`}>Гриль</button>
      <button onClick={() => setActiveCategory(4)} className={`rounded-[30px] cursor-pointer hover:shadow-xl font-bold w-[120.00010681152344px] transition-all duration-300 h-full ${activeCategory === 4 ? 'bg-black text-white' : 'bg-[#F9F9F9]'}`}>Острые</button>
      <button onClick={() => setActiveCategory(5)} className={`rounded-[30px] cursor-pointer hover:shadow-xl font-bold w-[145.26318359375px] transition-all duration-300 h-full ${activeCategory === 5 ? 'bg-black text-white' : 'bg-[#F9F9F9]'}`}>Закрытые</button>
    </div>
  )
}

export default Filter
