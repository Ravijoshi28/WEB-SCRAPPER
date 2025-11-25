import {create} from 'zustand';
import axiosInstance from '../lib/axios';

interface AuthStore {
  setIsAuthenticated: () => Promise<void>;
  user:string|null;
  logout:()=>Promise<void>;
}

export const useAuthStore=create<AuthStore>((set)=>({
   user:null,

    setIsAuthenticated:async ()=>{

        try {
            console.log("Fetching current user...");
            const user=await axiosInstance.get('/current_user');
            if(user.data){
                set({user:user.data});
            }
            console.log("Current User:",user.data);
            
        } catch (error) {
            console.error("Error fetching user:", error);
        }
    },
    logout:async ()=>{
        try {
            await axiosInstance.get('/logout');
            set({user:null});
        } catch (error) {
            console.error("Error during logout:", error);
        }}
}))