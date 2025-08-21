import { motion } from 'framer-motion'
export default function Hero(){
  return (
    <div className="container pt-10 pb-16">
      <div className="grid md:grid-cols-2 gap-8 items-center">
        <motion.div initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} transition={{duration:0.6}}>
          <h1 className="text-4xl md:text-5xl font-extrabold leading-[1.2]">
            پلتفرم خدماتی <span className="bg-clip-text text-transparent bg-gradient-to-l from-luxe-300 to-luxe-500">هوشمند</span> با
            مدیریت متمرکز تکنسین‌ها
          </h1>
          <p className="mt-4 text-lg opacity-90">
            قیمت‌گذاری عادلانه با هوش مصنوعی، پرداخت امانی، گارانتی کیفیت،
            و انطباق استاندارد برای ریشه‌کن کردن تقلب.
          </p>
          <div className="mt-6 flex gap-3">
            <a className="btn" href="/book">درخواست سرویس</a>
            <a className="btn-ghost" href="/investor">مشاهده دیتای سرمایه‌گذار</a>
          </div>
        </motion.div>
        <motion.div initial={{opacity:0,scale:0.96}} animate={{opacity:1,scale:1}} transition={{duration:0.6, delay:0.1}} className="card">
          <div className="text-sm opacity-80 mb-3">نمایش زنده‌ی قیمت تخمین‌زده</div>
          <div className="grid gap-3">
            <div className="flex items-center justify-between"><span>عیب: کولر گازی</span><span className="font-bold">۷۰۰٬۰۰۰ تومان</span></div>
            <div className="flex items-center justify-between"><span>اجرت پایه</span><span>۴۵۰٬۰۰۰</span></div>
            <div className="flex items-center justify-between"><span>قطعات (تخمینی)</span><span>۲۵۰٬۰۰۰</span></div>
            <div className="flex items-center justify-between"><span>کارمزد پلتفرم</span><span>۱۲٪</span></div>
          </div>
        </motion.div>
      </div>
    </div>
  )
}
