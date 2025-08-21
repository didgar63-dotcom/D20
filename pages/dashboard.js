import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import { useEffect, useState } from 'react'

export default function Dashboard(){
  const [data,setData] = useState([])
  useEffect(()=>{ fetch('/api/bookings').then(r=>r.json()).then(j=>setData(j.bookings||[])) },[])
  return (
    <div>
      <Navbar/>
      <div className="container py-10">
        <h1 className="text-3xl font-extrabold mb-4">داشبورد سفارش‌ها</h1>
        <div className="card">
          <table className="w-full text-sm">
            <thead><tr className="text-left opacity-70"><th>کد</th><th>شهر</th><th>شرح</th></tr></thead>
            <tbody>{data.map((b,i)=>(<tr key={i}><td className="py-2">{b.id}</td><td>{b.location?.city}</td><td className="opacity-80">{b.text}</td></tr>))}</tbody>
          </table>
        </div>
      </div>
      <Footer/>
    </div>
  )
}
