const Token_KEY = 'auth_token' ;
export const setToken = (token)=>{
       localStorage.setItem(Token_KEY,token)
};

export const getToken = ()=>{
    return localStorage.getItem(Token_KEY)
};

export const clearAuth = ()=>{
    localStorage.removeItem(Token_KEY)
}