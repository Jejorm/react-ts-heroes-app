import { createContext, useEffect, useState, type PropsWithChildren } from "react"
import type { Hero } from "../types/hero.interface"

interface FavoriteHeroContext {
  // State
  favorites: Hero[]
  favoriteCount: number

  // Methods
  isFavorite: (hero: Hero) => boolean
  toggleFavorite: (hero: Hero) => void
}


// eslint-disable-next-line react-refresh/only-export-components
export const FavoriteHeroContext = createContext({} as FavoriteHeroContext)

const getFavoritesFromLocalStorage = (): Hero[] => {
  const favorites = localStorage.getItem('favorites')
  return favorites ? JSON.parse(favorites) : []
}

export const FavoriteHeroProvider = ({ children }: PropsWithChildren) => {

  const [favorites, setFavorites] = useState<Hero[]>(getFavoritesFromLocalStorage())

  const toggleFavorite = (hero: Hero) => {
    const heroExists = favorites.find(h => h.id === hero.id)

    if (heroExists) {
      setFavorites(prevFavorites => {
        return prevFavorites.filter(prevFavorite => prevFavorite.id !== hero.id)
      })
      return
    }

    setFavorites(prevFavorites => [...prevFavorites, hero])
  }

  const isFavorite = (favorite: Hero) => {
    return favorites.some(f => f.id === favorite.id)
  }

  useEffect(() => {
    localStorage.setItem('favorites', JSON.stringify(favorites))
  }, [favorites])

  return (
    <FavoriteHeroContext value={{
      favorites,
      favoriteCount: favorites.length,
      isFavorite,
      toggleFavorite,
    }}>
      {children}
    </FavoriteHeroContext>
  )
}