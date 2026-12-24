import { createContext, useContext } from "react";

// 1. Creates the ThemeContext with default fallback values
// (Gives autocomplete in VS Code and prevents crashes if used outside a Provider)
export const ThemeContext = createContext({
    themeMode: "light",
    darkTheme: () => {},
    lightTheme: () => {},
})

// 2. Exports the Provider directly so App.jsx can wrap components with <ThemeProvider>
// instead of writing <ThemeContext.Provider>
export const ThemeProvider = ThemeContext.Provider

// 3. Custom hook: saves you from importing both 'useContext' and 'ThemeContext' in every file.
// Now components like ThemeBtn.jsx can just call useTheme() directly
export default function useTheme(){
    return useContext(ThemeContext)
}