import Navbar from '../components/Navbar'
import Hero from '../components/Hero'
import Footer from '../components/Footer'

function Feature({title,desc}){
  return (<div className="card hover:shadow-luxe transition"><div className="text-lg font-bold mb-1">{title}</div><p className="opacity-80">{desc}</p></div>)
}

export default function Home(){
  return (
    <div>
      <Navbar/>
      <Hero/>
      <section className="container grid md:grid-cols-3 gap-4">
        <Feature title="قیمت‌گذاری عادلانه با AI" desc="فرمول شفاف: زمان کار × نرخ محلی + قطعه بر اساس مرجع + ایاب‌وذهاب."/>
        <Feature title="ضد دورزدن پلتفرم" desc="گارانتی، بیمه خدمات، وفاداری هوشمند، و قراردادهای منصفانه با تکنسین."/>
        <Feature title="پرداخت امانی (Escrow)" desc="وجه تا تأیید کیفیت کار نزد پلتفرم می‌ماند، سپس آزاد می‌شود."/>
      </section>
      <section className="container grid md:grid-cols-2 gap-4 mt-10">
        <div className="card">
          <div className="text-xl font-bold mb-2">اعتبارسنجی چندلایه</div>
          <p className="opacity-80">هویت واقعی، امتیاز مشتریان، ارزیابی مخفی کیفیت، نرخ بازگشت خرابی.</p>
        </div>
        <div className="card">
          <div className="text-xl font-bold mb-2">داشبورد شفافیت</div>
          <p className="opacity-80">چک‌لیست قبل/بعد، عکس قطعه معیوب/جدید، ویدئوی تأیید رفع عیب.</p>
        </div>
      </section>
      <Footer/>
    </div>
  )
}
