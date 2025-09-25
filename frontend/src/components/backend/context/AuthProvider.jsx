import { useState } from "react";
import AuthContext from "./AuthContext";


export const AuthProvider = ({children}) => {
    const userInfo = localStorage.getItem('userInfo')
        ? JSON.parse(localStorage.getItem('userInfo'))
        : null;

    const [user, setUser] = useState(userInfo);

    const login = (user) => {
        setUser(user);
        localStorage.setItem('userInfo', JSON.stringify(user));
    } 

    const logout = () => {
        localStorage.removeItem('userInfo');
        setUser(null);
    }

    return (
        <AuthContext.Provider value={{ user, login, logout }}>
            {children}
        </AuthContext.Provider>
    )
}
