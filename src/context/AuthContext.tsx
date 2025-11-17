import { createContext} from "react";
import {type ReactNode} from "react";

type AuthContextType = {
    token:string | null;
    login:(token: string) => void;
    logout:() => void;
   
};


export const AuthContext = createContext <AuthContextType | undefined>(undefined);

export type {ReactNode}