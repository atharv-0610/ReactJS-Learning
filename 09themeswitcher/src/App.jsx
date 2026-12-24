import { useEffect, useState } from 'react'
import './App.css'
// 1. Brings in ThemeProvider from our custom theme context file
import { ThemeProvider } from './context/theme'
import ThemeBtn from './components/ThemeBtn'
import Card from './components/Card'

function App() {
  // 2. State tracking the current theme mode (starts on "light")
  const [themeMode, setThemeMode] = useState("light")

  // 3. Helper functions passed into Context so child components (like ThemeBtn) can switch the theme
  const lightTheme = () => {
    setThemeMode("light")
  }

  const darkTheme = () => {
    setThemeMode("dark")
  }

  // 4. Actual change in theme: runs whenever 'themeMode' changes
  // Removes both old classes from <html> and adds the active one ("light" or "dark")
  // so Tailwind's dark: utility classes kick in across the whole page
  useEffect(() => {
    document.querySelector('html').classList.remove("light", "dark")
    document.querySelector('html').classList.add(themeMode)
  }, [themeMode])
  

  return (
    // 5. Wraps the UI in ThemeProvider and shares themeMode + both toggle functions
    <ThemeProvider value={{themeMode, lightTheme, darkTheme}}>
      <div className="flex flex-wrap min-h-screen items-center bg-white dark:bg-gray-900">
          <div className="w-full">
              {/* Toggle button aligned to the right above the card */}
              <div className="w-full max-w-sm mx-auto flex justify-end mb-4">
                  <ThemeBtn />
              </div>

              {/* Card component that reacts automatically to light/dark mode */}
              <div className="w-full max-w-sm mx-auto">
                  <Card />
              </div>
          </div>
      </div>
    </ThemeProvider>
  )
}

export default App