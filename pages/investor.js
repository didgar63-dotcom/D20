import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

function Stat({label,value,desc}){
  return (<div className="card"><div className="text-3xl font-extrabold">{value}</div><div className="opacity-80">{label}</div><div className="text-xs opacity-70 mt-2">{desc}</div></div>)
}

export default function Investor(){
  return (
    <div>
      <Navbar/>
      <div className="container py-10">
        <h1 className="text-3xl font-extrabold mb-6">پکیج جذب سرمایه‌گذار</h1>
        <div className="grid md:grid-cols-3 gap-4">
          <Stat label="CAC تخمینی" value="۳۵۰٬۰۰۰ تومان" desc="با ارجاعات داخلی و SEO تا ۲۵۰٬۰۰۰ قابل کاهش است."/>
          <Stat label="LTV سالانه" value="۲.۸ میلیون تومان" desc="میانگین ۳.6 سفارش × ۷۸۰هزار تومان حاشیه یکتا."/>
          <Stat label="Payback" value="کمتر از ۲ ماه" desc="با مدل وفاداری و Escrow."/>
        </div>
        <div className="card mt-6">
          <div className="font-bold mb-2">مزیت مطلق رقابتی</div>
          <ul className="list-disc pr-6 space-y-1 opacity-90">
            <li>مدیریت متمرکز تکنسین‌های استخدامی (نه مارکت‌پلیس آزاد).</li>
            <li>قیمت‌گذاری الگوریتمی با مرجع استاندارد (Blue Book) + نرخ محلی.</li>
            <li>Escrow + چک‌لیست دیجیتال قبل/بعد + مدارک اجباری.</li>
            <li>AI در تشخیص و برآورد اولیه (متن/تصویر/صدا – فازبندی).</li>
          </ul>
        </div>
      </div>
      <Footer/>
    </div>
  )
}
