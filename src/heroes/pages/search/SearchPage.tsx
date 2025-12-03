import { CustomJumbotron } from "@/components/custom/CustomJumbotron"
import { HeroStats } from "@/heroes/components/HeroStats"
import { SearchControls } from "./ui/SearchControls"
import { CustomBreadcrumbs } from "@/components/custom/CustomBreadcrumbs"

const SearchPage = () => {
  return (
    <>
      <CustomJumbotron title="Superheroes Search" description="Discover, explore and manage superheroes and villains" />

      <CustomBreadcrumbs currentPage="Superheroes Search" breadcrumbs={[
        { label: 'Home', to: '/' },
        { label: 'Home2', to: '/' },
        { label: 'Home3', to: '/' },
      ]} />

      {/* Stats Dashboard */}
      <HeroStats />

      {/* Controls */}
      <SearchControls />
    </>
  )
}

export default SearchPage