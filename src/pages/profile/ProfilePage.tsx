import { Link } from "react-router";
import { useGetMeQuery } from "../../entities/user/api/userApi";

export function ProfilePage(){
    const { data: user, isLoading, isError } = useGetMeQuery();
    if(isLoading){
        return (
            <h1>Завантаження профілю</h1>
        )
    }
    return (
        <section> 
            <h1>Мій профіль</h1>
            { isError || !user ?
                (<p>Дані профілю недоступні. <Link to="/login">Перейти до входу</Link></p>)
            :
                <p>Email: {user.email}</p>
            }
        </section>
    )
}