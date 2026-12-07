import { useNavigate } from "react-router";
import { useLogoutMutation } from "../api/authApi"

export function LogoutButton(){
    const [ logout, {isLoading, isError}] = useLogoutMutation()
    const navigate = useNavigate()

    async function handleLogout(){
        try{
            await logout().unwrap();
            navigate("/login")
        }catch(error){
            console.log(error)
        }
    }
    return(
        <div>
            <button 
                type="button"
                onClick={handleLogout}
                disabled={isLoading}
            >{isLoading ? "Вихід..." : "Вийти"}</button>
            {isError && (<span>Не вдалося вийти</span>)}
        </div>
    )
}