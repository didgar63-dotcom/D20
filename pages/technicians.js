import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
const sample = [
  {name:'علی تهرانی', skills:'کولر گازی، لوله‌کشی', rating:4.9, city:'تهران'},
  {name:'رضا مرادی', skills:'برق‌کاری، پکیج', rating:4.8, city:'کرج'},
  {name:'سارا محمدی', skills:'BMS، شبکه', rating:4.7, city:'تهران'}
]
export default function Technicians(){
  return (
    <div>
      <Navbar/>
      <div className="container py-10">
        <h1 className="text-3xl font-extrabold mb-6">تکنسین‌های برگزیده</h1>
        <div className="grid md:grid-cols-3 gap-4">
          {sample.map((t,i)=>(
            <div key={i} className="card">
              <div className="text-lg font-bold">{t.name}</div>
              <div className="opacity-80">{t.skills}</div>
              <div className="opacity-80">شهر: {t.city}</div>
              <div className="mt-1">امتیاز: <b>{t.rating}</b></div>
            </div>
          ))}
        </div>
      </div>
      <Footer/>
    </div>
  )
}
