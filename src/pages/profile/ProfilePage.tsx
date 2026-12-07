import { Link } from "react-router";
import { useAuth } from "../../entities/user/model/useauth";

export function ProfilePage(){
    const { user, isUserLoading } = useAuth();
    if(isUserLoading){
        return (
            <h1>Завантаження профілю</h1>
        )
    }
    return (
        <section> 
            <h1>Мій профіль</h1>
            { !user ?
                (<p>Дані профілю недоступні. <Link to="/login">Перейти до входу</Link></p>)
            :
                <p>Email: {user.email}</p>
            }
        </section>
    )
}