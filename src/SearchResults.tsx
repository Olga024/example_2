import { Card } from "./Card";
import type { TSearchResultItem } from "./SearchInput";
import "./SearchResults.scss"

type TSearchResultProps = {
    searchResults: TSearchResultItem[];
}


export const SearchResults = ({searchResults}:TSearchResultProps) => {

    return (
        <div className="cards-list">{searchResults.map((item) => {return <Card key={item.imdbID} item={item}/>}) }</div>
    )
}