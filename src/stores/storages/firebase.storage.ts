import { createJSONStorage, StateStorage } from "zustand/middleware";

const firebaseURL = "https://zustand-storage-e9db9-default-rtdb.firebaseio.com/zustand";

export const firebaseAPI: StateStorage = {
    getItem: async (name: string): Promise<string | null> => {
        // console.log("getItem", name);
        try {
            const data = await fetch(`${firebaseURL}/${name}.json`).then(res => res.json());
            console.log(data);
            return data;
        } catch (error) {
            throw error;
        }
    },
    setItem: async (name: string, value: string): Promise<void> => {
        console.log("setItem", name, value);
        
        try {
            const response = await fetch(`${firebaseURL}/${name}.json`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: value
            });
            
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            
            const data = await response.json();
            console.log("Data saved successfully:", data);
        } catch (error) {
            console.error("Error saving to Firebase:", error);
            throw error;
        }
    },
    removeItem: async (name: string): Promise<void> => {
        console.log("removeItem", name);
        
        try {
            const response = await fetch(`${firebaseURL}/${name}.json`, {
                method: 'DELETE'
            });
            
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            
            console.log("Item removed successfully from Firebase");
        } catch (error) {
            console.error("Error removing from Firebase:", error);
            throw error;
        }
    }
}

export const firebaseStorage = createJSONStorage(() => firebaseAPI)