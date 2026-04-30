import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { Toaster } from 'sonner'
import { FavoritesProvider } from './context/FavoritesContext'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import Explore from './pages/Explore'
import Detail from './pages/Detail'
import Favorites from './pages/Favorites'
import Contact from './pages/Contact'
import NotFound from './pages/NotFound'

export default function App() {
  return (
    <FavoritesProvider>
      <BrowserRouter>
        <div className="min-h-screen bg-portal-dark">
          <Navbar />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/explorar" element={<Explore />} />
            <Route path="/detalle/:id" element={<Detail />} />
            <Route path="/favoritos" element={<Favorites />} />
            <Route path="/contacto" element={<Contact />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </div>
        <Toaster
          position="bottom-right"
          toastOptions={{
            style: {
              background: '#12121A',
              border: '1px solid #1E1E2E',
              color: '#E8E8F0',
            },
          }}
        />
      </BrowserRouter>
    </FavoritesProvider>
  )
}
