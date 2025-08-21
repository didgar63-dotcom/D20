import { v4 as uuidv4 } from 'uuid'
const store = globalThis.__didgar_bookings || (globalThis.__didgar_bookings = [])
export default function handler(req,res){
  if(req.method==='POST'){
    const { text='', location={city:'تهران'} } = req.body || {}
    const id = uuidv4()
    const booking = { id, text, location, created_at: new Date().toISOString() }
    store.unshift(booking)
    return res.json({ ok:true, booking })
  }
  return res.json({ bookings: store })
}
