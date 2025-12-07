import type { TSearchResultItem } from "./SearchInput"
import "./Card.scss"

type TCardProps = {
    item: TSearchResultItem;
}

/*Title: string,
    Year: string,
    imdbID: string,
    Type: string,
    Poster: string
    */

export const Card = ({ item }: TCardProps) => {

    return (<div className="card-wrapper">

        <div>{item.Title}</div>
        <div>{item.Year}</div>
        <div>{item.imdbID}</div>
        <div><img src={item.Poster}/></div>
    </div>
    )
}