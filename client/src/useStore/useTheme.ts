 import { create } from "zustand";

 export const useTheme=create((set)=>({
    theme:localStorage.getItem("chat-theme")||"cyberpunk",
setTheme:(theme:any)=>{
    localStorage.setItem("chat-theme",theme);

    set({theme});},
 }))