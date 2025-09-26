import { AxiosError } from "axios";
import { tesloAPI } from "../api/teslo.api";

export interface LoginResponse {
    id: string;
    email: string;
    fullName: string;
    isActive: boolean;
    roles: string[],
    token: string;
}

export class AuthServices {
    static login = async (email: string, password: string) : Promise<LoginResponse> => {
        try {
            const response = await tesloAPI.post<LoginResponse>('/auth/login', { email, password });
            return response.data;
        }catch (error) {
            if(error instanceof AxiosError) {
                console.log(error.response?.data);
                throw new Error(error.response?.data);
            }
            throw new Error('Error al iniciar sesión');
        }
    };

    static checkStatus = async (token: string) : Promise<LoginResponse> => {
        try {
            const response = await tesloAPI.get<LoginResponse>('/auth/check-status');
            return response.data;
        }catch (error) {
            if(error instanceof AxiosError) {
                console.log(error.response?.data);
                throw new Error(error.response?.data);
            }
            throw new Error('Error al verificar el estado');
        }
    } 
}