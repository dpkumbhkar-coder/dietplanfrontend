import api from './axios'
import { setToken } from '../utils/storage' ;

export const signup = async(payload)=>{
    const { data } = await api.post('/signup',payload)
    return data
};

export const login = async(payload)=>{
    const {data } = await api.post('/signin',payload)
    setToken(data.token)
    return data
};

export const forgetpassword = async({email})=>{
       const { data } = await api.post('/forgetpassword',{email});
       return data
};

export const resetpassword = async(token,password)=>{
    const { data } = await api.post(`/reset-password/${token}`,{password})
    return data
}

