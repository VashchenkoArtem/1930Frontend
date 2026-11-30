import { Link } from "react-router";
import { LoginForm } from "../../features/auth/ui/LoginForm";

export function LoginPage(){
    return (
        <section> 
            <LoginForm/> 
            <p><Link to="/register">Створити обліковий запис</Link></p>
            <p><Link to="/profile">Перейти до профілю</Link></p>
        </section>
    )
}