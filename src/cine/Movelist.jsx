import { getAllMovies } from "../data/movies"
import Movecard from "./Movecard"
export default function Movelist() {

    const movies = getAllMovies()

    return (
        <div>
            <div className="content">
                <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-7">
                   {
                    movies.map((movie) => (
                   <Movecard key={movie.id} movie={movie}> </Movecard>
                    ))
                   }

                    
                </div>
            </div>
        </div>
    )
}