import { useState } from 'react'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

export default function Book(){
  const [text,setText] = useState('')
  const [city,setCity] = useState('تهران')
  const [resp,setResp] = useState(null)
  const submit = async (e)=>{
    e.preventDefault()
    const r = await fetch('/api/bookings', { method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify({ text, location:{city} }) })
    const j = await r.json()
    setResp(j.booking)
  }
  return (
    <div>
      <Navbar/>
      <div className="container py-10">
        <h1 className="text-3xl font-extrabold mb-4">درخواست سرویس</h1>
        <form onSubmit={submit} className="grid gap-3 card">
          <label className="grid gap-1">
            <span>شرح مشکل</span>
            <textarea className="bg-white/5 border border-white/10 rounded-xl p-3" value={text} onChange={e=>setText(e.target.value)} placeholder="مثلاً کولر صدا می‌دهد، باد خنک نیست..." />
          </label>
          <label className="grid gap-1">
            <span>شهر</span>
            <input className="bg-white/5 border border-white/10 rounded-xl p-3" value={city} onChange={e=>setCity(e.target.value)} />
          </label>
          <button className="btn w-fit">ثبت درخواست</button>
        </form>
        {resp && <div className="card mt-4"><div>سفارش ثبت شد: <b>{resp.id}</b></div><div>شهر: {resp.location?.city}</div><div>متن: {resp.text}</div></div>}
      </div>
      <Footer/>
    </div>
  )
}
