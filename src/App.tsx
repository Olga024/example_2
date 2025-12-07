import { useState } from 'react'
import './App.scss'
import { SearchInput, type TSearchResultItem } from './SearchInput'
import { SearchResults } from './SearchResults'

function App() {
  const [searchResults, setSearchResults] = useState<TSearchResultItem[]>([])

  return (
    <>
      <SearchInput setSearchResults={setSearchResults} />
      <SearchResults searchResults={searchResults} />
    </>
  )
}

export default App
