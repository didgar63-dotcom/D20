export default function Footer(){
  return (
    <footer className="mt-16 border-t border-white/10">
      <div className="container py-10 text-sm opacity-80">
        © {new Date().getFullYear()} دیدگر — همه حقوق محفوظ است.
      </div>
    </footer>
  )
}
