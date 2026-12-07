import { Link } from "react-router";
import { useAuth } from "../../entities/user/model/useauth";
import { LogoutButton } from "../../features/auth/ui/LogoutButton";

export function Header(){
    const { user, isUserLoading } = useAuth()
    return (
        <header>
            <nav>
                <Link to="/">Каталог</Link>
                { isUserLoading ? null : 
                    user ? (
                        <div>
                            <Link to="/profile">Профіль</Link>
                            <span>{user.email}</span>
                            <LogoutButton/>
                        </div>
                    ) : (
                        <div>
                            <Link to="/login">Вхід</Link>
                            <Link to="/register">Реєстрація</Link>
                        </div>
                    )
                    }
            </nav>
        </header>
    )
}