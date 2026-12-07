const apiKey = import.meta.env.VITE_API_KEY;
const BASE = 'https://www.omdbapi.com';
export interface Movie {
    Title: string,
    Year: string,
    imdbID: string,
    Type: "movie" | "series" | "episode" | string,
    Poster: string
}
export interface MovieSearch {
    Search?: Movie[],
    totalResults?: string,
    Response: "True" | "False",
    Error?: string
}
export async function request(text: string, signal?: AbortSignal) {
    const response = await fetch(`${BASE}/?s=${encodeURIComponent(text)}&apikey=${apiKey}`, {signal})
    if(!response.ok){
        throw new Error("Ошибка")
    }
    const data: MovieSearch = await response.json()
    if(data.Response === "False"){
        throw new Error(data.Error || "Ничего не найдено")
    }
    return data
}
export async function movieDatails(id: string, signal?: AbortSignal) {
  const response = await fetch(
  `${BASE}/?i=${encodeURIComponent(id)}&plot=full&apikey=${apiKey}`,
  { signal }
);
  if (!response.ok) {
    throw new Error("Ошибка сети или сервера");
  }
  const data = await response.json();
  if (data.Response === "False") {
    throw new Error(data.Error || "Фильм не найден");
  }
  return data;
}

