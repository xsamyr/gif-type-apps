import { useRef, useState } from "react";
import type { Gif } from "../interface/gif.interface";
import { getGifsByQuery } from "../actions/get-gifs-query.action";

// const gifsCache: Record<string, Gif[]> = {};

export const useGifst = () => {


    const [previousTerm, setPreviousTerm] = useState<string[]>([]);
    const [gif, setGif] = useState<Gif[]>([]);

    const gifsCache = useRef<Record<string, Gif[]>>({});

    const handleTermClicked = async (term: string) => {

        if (gifsCache.current[term]) {
            setGif(gifsCache.current[term]);
            return;
        }
        const gifs = await getGifsByQuery(term);
        setGif(gifs);

    };

    const handleSearch = async (query: string = '') => {

        const cleanQuery = query.toLowerCase().trim();
        if (cleanQuery.length === 0) return;
        if (previousTerm.includes(cleanQuery)) return;


        setPreviousTerm([cleanQuery, ...previousTerm].splice(0, 8));

        const gifs = await getGifsByQuery(cleanQuery);
        setGif(gifs);
        gifsCache.current[query] = gifs;

        console.log(gifsCache);

    }

    return {
        previousTerm,
        gif,
        handleSearch,
        handleTermClicked,

    }
}
