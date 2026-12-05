import axios from "axios";
import secureLocalStorage from "react-secure-storage"

<<<<<<< Updated upstream
const apiLocal = "https://localhost:7225/api/";
=======
const baseURL = process.env.NEXT_PUBLIC_API_URL;    
>>>>>>> Stashed changes

const apiRemota = "";

export const api = axios.create({
    baseURL: apiLocal
})

api.interceptors.request.use((config) => {
    const token = secureLocalStorage.getItem("Token");

    if(token){
        config.headers.Authorization = "Bearer " + token;
    }
    return config;
});