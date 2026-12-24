// 1. Brings in the shared Header and Footer that should stay on every page
import Header from './components/Header/Header'
import Footer from './components/Footer/Footer'
// 2. Brings in Outlet from React Router—the placeholder slot where child pages render
import { Outlet } from 'react-router-dom'

function Layout() {
  return (
    // Fragment (<>...</>) groups Header, Outlet, and Footer without an extra <div>
    <>
      <Header />
      {/* 3. Swaps in the active page component (Home, About, Contact, User, Github)
             while keeping the Header above and Footer below unchanged */}
      <Outlet />
      <Footer />
    </>
  )
}

export default Layout