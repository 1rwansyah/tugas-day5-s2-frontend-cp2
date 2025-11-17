import { useState } from "react";
import { AuthContext } from "./AuthContext";
import type { ReactNode } from "react";


export function Authprovider({children}: {children: ReactNode}) {
    const [token, setToken] = useState<string | null> (
        () => localStorage.getItem("token"));

    // login
    const login = (token:string) => {
        localStorage.setItem("token", token);
        setToken(token);
    };

    //logout
    const logout = () => {
        localStorage.removeItem("token");
        setToken(null);
    };

    return(
        <AuthContext.Provider value={{token, login, logout}}>
            {children}
        </AuthContext.Provider>
    );
}