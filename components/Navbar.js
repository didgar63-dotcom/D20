import Link from 'next/link'
import ThemeToggle from './ThemeToggle'
export default function Navbar(){
  return (
    <header className="sticky top-0 z-40 backdrop-blur bg-luxe-900/70 border-b border-white/10">
      <div className="container py-3 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-l from-luxe-500 to-luxe-700 grid place-items-center font-extrabold">د</div>
          <div>
            <div className="text-xl font-extrabold">دیدگر</div>
            <div className="text-xs opacity-70">پلتفرم هوشمند همگام‌ساز مهارت‌های تحصیلی و شغلی</div>
          </div>
        </div>
        <nav className="flex items-center gap-2">
          <Link className="btn-ghost" href="/book">رزرو</Link>
          <Link className="btn-ghost" href="/technicians">تکنسین‌ها</Link>
          <Link className="btn-ghost" href="/dashboard">داشبورد</Link>
          <Link className="btn" href="/investor">برای سرمایه‌گذار</Link>
          <ThemeToggle/>
        </nav>
      </div>
    </header>
  )
}
