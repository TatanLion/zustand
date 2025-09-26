import { createJSONStorage, StateStorage } from "zustand/middleware";

export const customStorage : StateStorage = {
    getItem: (name : string) : string | Promise<string | null> | null => {
        // console.log("getItem", name);
        const data = sessionStorage.getItem(name);
        if (data) {
            return data;
        }
        return null;
    },
    setItem: (name : string, value : string) : void | Promise<void> => {
        // console.log("setItem", name, value);
        sessionStorage.setItem(name, value);
    },
    removeItem: (name : string) : void | Promise<void> => {
        // console.log("removeItem", name);
        sessionStorage.removeItem(name);
    }
}

export const customSessionStorage = createJSONStorage(() => customStorage)