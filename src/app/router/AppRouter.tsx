import { Route, Routes } from "react-router";
import { LoginPage } from "../../pages/login/LoginPage";
import { MainLayout } from "../layouts/MainLayout";
import { CatalogPage } from "../../pages/catalog/CatalogPage";
import { RegisterPage } from "../../pages/register/RegisterPage";
import { ProfilePage } from "../../pages/profile/ProfilePage";
import { NotFoundPage } from "../../pages/not-found/NotFoundPage";

export function AppRouter(){
    return (
        <Routes>
            <Route path="/" element={<MainLayout/>}>
                <Route index element={<CatalogPage/>}/>
                <Route path="/login" element={<LoginPage/>}/>
                <Route path="/register" element={<RegisterPage/>}/>
                <Route path="/profile" element={<ProfilePage/>}/>
                <Route path="*" element={<NotFoundPage/>}/>
            </Route>
        
        </Routes>
    )
}