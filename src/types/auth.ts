
export type Loginpayload = {
    username: string;
    password : string;
};

export type AuthcontextType ={
    token: string;
    login: (token: string) => void;
    logout: () => void;
};