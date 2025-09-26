import { create, StateCreator } from "zustand"
import { AuthStatus, User } from "../../interfaces"
import { AuthServices } from "../../services/auth.services"
import { devtools, persist } from "zustand/middleware"

export interface AuthState {
    status: AuthStatus
    token?: string
    user?: User

    loginUser: (email: string, password: string) => Promise<void>
}

const storeAuth: StateCreator<AuthState> = (set) => ({
    status: 'not-authorized',
    token: undefined,
    user: undefined,

    loginUser: async (email: string, password: string) => {
        try {
            const { token, ...user } = await AuthServices.login(email, password);
            set({ status: 'authorized', token, user });
        } catch (error) {
            console.log(error);
            set({ status: 'not-authorized', token: undefined, user: undefined })
        }
    }

})

export const useAuthStore = create<AuthState>()(
    devtools(
        persist(
            storeAuth,
            { name: 'auth-storage' }
        )
    )
);