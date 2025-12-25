import  { useContext } from 'react'
import { ThemeContext } from './theme-context'
const ThemeSwitcher = () => {

    const {isDarkMode,toggleTheme} = useContext(ThemeContext)
  return (
    <button onClick={toggleTheme}>Switch to dark mode </button>
  )
}

export default ThemeSwitcher
