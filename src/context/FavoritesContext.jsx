import { createContext, useContext, useEffect, useMemo, useState } from 'react'

const FavoritesContext = createContext(null)

export function FavoritesProvider({ children }) {
  const [favorites, setFavorites] = useState([])

  useEffect(() => {
    const stored = window.localStorage.getItem('rm-favorites')
    if (stored) {
      try {
        setFavorites(JSON.parse(stored))
      } catch (error) {
        console.warn('Error parsing stored favorites', error)
      }
    }
  }, [])

  useEffect(() => {
    window.localStorage.setItem('rm-favorites', JSON.stringify(favorites))
  }, [favorites])

  const value = useMemo(
    () => ({
      favorites,
      addFavorite: (character) => {
        setFavorites((current) => {
          if (current.some((item) => item.id === character.id)) {
            return current
          }
          return [...current, character]
        })
      },
      removeFavorite: (id) => {
        setFavorites((current) => current.filter((item) => item.id !== id))
      },
      isFavorite: (id) => favorites.some((item) => item.id === id),
      toggleFavorite: (character) => {
        setFavorites((current) => {
          if (current.some((item) => item.id === character.id)) {
            return current.filter((item) => item.id !== character.id)
          }
          return [...current, character]
        })
      },
    }),
    [favorites],
  )

  return <FavoritesContext.Provider value={value}>{children}</FavoritesContext.Provider>
}

export function useFavorites() {
  const context = useContext(FavoritesContext)
  if (!context) {
    throw new Error('useFavorites must be used inside FavoritesProvider')
  }
  return context
}
