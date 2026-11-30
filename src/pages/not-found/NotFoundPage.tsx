import { Link } from "react-router"

export function NotFoundPage(){
    return(
        <section>
            <h1>404 - сторiнку не знайдено</h1>
            <Link to="/catalog">Повернутися до каталогу</Link>
        </section>
    )
}