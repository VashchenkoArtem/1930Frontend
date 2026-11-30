import { ApiProvider } from "@reduxjs/toolkit/query/react";
import { baseApi } from "../../shared/api/baseApi";
import { BrowserRouter } from "react-router";
import type { ReactNode } from "react";

type AppProvidersProps = {
    children: ReactNode,
}
export function AppProviders({ children }: AppProvidersProps){
    return (
        <ApiProvider api={baseApi}>
            <BrowserRouter>{ children }</BrowserRouter>
        </ApiProvider>
    )
}