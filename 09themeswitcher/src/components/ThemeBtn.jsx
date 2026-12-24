// Brings in the custom useTheme hook from your theme context file
import useTheme from '../context/theme';

// Defines and exports the ThemeBtn component
export default function ThemeBtn() {
    
    // Pulls the current themeMode and both toggle functions out of ThemeContext
    const {themeMode, lightTheme, darkTheme} = useTheme()
    // Runs every time the toggle checkbox is clicked
    const onChangeBtn = (e) => {
        // Checks whether the checkbox is now ON (true) or OFF (false)
        const darkModeStatus = e.currentTarget.checked
        // If checked, switch the theme to dark mode
        if (darkModeStatus) {
            darkTheme()
        // Otherwise, switch the theme back to light mode
        } else {
            lightTheme()
        }
    }
    // Returns the toggle switch UI (JSX)
    return (
        // Wraps the checkbox, switch track, and label text so clicking anywhere toggles it
        <label className="relative inline-flex items-center cursor-pointer">
            {/* Hidden checkbox that actually tracks the ON/OFF state */}
            <input
                type="checkbox"
                value=""
                // 'sr-only' hides it visually; 'peer' lets the next <div> react to its checked/focus state
                className="sr-only peer"
                // Calls onChangeBtn whenever the user clicks the toggle
                onChange={onChangeBtn}
                // Keeps the checkbox visually synced with the current themeMode state
                checked={themeMode=== "dark"}
            />
            {/* Styled pill track + sliding white knob (moves right and turns blue when the peer checkbox is checked) */}
            <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 dark:peer-focus:ring-blue-800 rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-blue-600"></div>
            {/* Label text displayed next to the toggle switch */}
            <span className="ml-3 text-sm font-medium text-gray-900 dark:text-gray-100">Toggle Theme</span>
        </label>
    );
}