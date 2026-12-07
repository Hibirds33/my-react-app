import { Route, Routes } from "react-router"
import SearchPage from "./pages/SearchPage"
import MoviePage from "./pages/MoviePage"
import NotFound from "./pages/NotFound"

function App() {
  return (
    <Routes>
      <Route path="/" element={<SearchPage />}></Route>
      <Route path="/movie/:id" element={<MoviePage/>}></Route>
      <Route path="*" element={<NotFound />}></Route>
    </Routes>
  )
}
export default App
