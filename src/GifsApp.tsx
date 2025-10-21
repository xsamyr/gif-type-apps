
import { GifList } from "./gifs/components/GifList"
import { PreviousSearches } from "./gifs/components/PreviousSearches"
import { useGifst } from "./gifs/hooks/useGifst"
import { Customheaders } from "./shared/components/CustomHeaders"
import { SearchBar } from "./shared/components/SearchBar"





export const GifsApp = () => {

    const { gif, handleSearch, previousTerm, handleTermClicked } = useGifst()

    return (

        <>
            {/* header */}
            <Customheaders title="Buscador de Gifs" description="Descubre y comparte el Gifs" />

            {/* search */}
            <SearchBar
                placeholder="Busca lo que quieras"
                onQuery={handleSearch}
            />

            {/* Busquedas previas */}

            <PreviousSearches searches={previousTerm} onLabelClicked={handleTermClicked} />

            {/* Gifs */}
            <GifList Gifs={gif} />

        </>
    )
}
