import { Link } from "react-router";

export function Header(){
    return (
        <header>
            <nav>
                <Link to="/">Каталог</Link>
                <Link to="/login">Вхід</Link>
                <Link to="/register">Реєстрація</Link>
                <Link to="/profile">Профіль</Link>
            </nav>
        </header>
    )
}