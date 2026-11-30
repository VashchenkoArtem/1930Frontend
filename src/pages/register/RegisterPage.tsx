import { Link } from "react-router";
import { RegisterForm } from "../../features/auth/ui/RegisterForm";

export function RegisterPage(){
    return (
        <section> 
            <RegisterForm/> 
            <p><Link to="/login">Вже є обліковий запис? Увійти</Link></p>
        </section>
    )
}