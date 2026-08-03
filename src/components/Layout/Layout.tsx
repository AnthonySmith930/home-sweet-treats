import { Outlet } from 'react-router-dom'
import NavBar from '@/components/NavBar'
import Footer from '@/components/Footer'
import AnnouncementsBanner from '@/components/AnnouncementsBanner'

export default function Layout() {
  return (
    <div className="flex flex-col min-h-screen">
      <AnnouncementsBanner />
      <NavBar />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}
