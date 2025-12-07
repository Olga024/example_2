import { useCallback, useState } from "react"

const BASE_URL = "https://www.omdbapi.com/";
const API_KEY = "64405bd2";

export type TSearchResultItem = {
    Title: string,
    Year: string,
    imdbID: string,
    Type: string,
    Poster: string
}

type TSearchInputProps = {
    setSearchResults: (searchResults: TSearchResultItem[]) => void
}


export const SearchInput = ({ setSearchResults }: TSearchInputProps) => {
    const [searchInputValue, setSearchInputValue] = useState('')


    const handleChangeInput = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
        setSearchInputValue(e.target.value)
    }, [setSearchInputValue])

    const handleClickButton = useCallback(() => {
        const url = `${BASE_URL}?apikey=${API_KEY}&s=${searchInputValue}`;
        fetch(url)
            .then((response) => response.json())
            .then((data) => {
                console.log({data});
                setSearchResults(data.Search)
            })
            .catch((err) => console.error(err));

    }, [searchInputValue])

    return <div className="search-panel">
        <input
            onChange={handleChangeInput}
        />
        <button
            onClick={handleClickButton}
        >Search</button>
    </div>
}