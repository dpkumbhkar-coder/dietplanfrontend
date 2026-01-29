import { createContext ,useContext , useEffect , useState } from "react";
import { clearAuth, getToken } from "../utils/storage";

const AuthContext = createContext();

export const AuthProvider = ({children})=>{
      const [token , setTokenState] = useState(null);
      const [loading, setLoading] = useState(true);

      useEffect(()=>{
        const storedToken = getToken();
        if(storedToken){
            setTokenState(storedToken)
        }
        setLoading(false)
      },[])

    const logout = ()=>{
        clearAuth()
        setTokenState(null)
    }
  
    return <AuthContext.Provider value={{token , loading , logout , setTokenState}} >
        {children}
    </AuthContext.Provider>
}   

export const useAuth = ()=>useContext(AuthContext)