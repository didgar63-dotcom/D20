import { useTheme } from 'next-themes'
export default function ThemeToggle(){
  const { theme, setTheme } = useTheme()
  return (
    <button className="btn-ghost" onClick={()=>setTheme(theme==='dark'?'light':'dark')}>
      {theme==='dark'?'تم روشن':'تم تیره'}
    </button>
  )
}
