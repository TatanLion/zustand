import { create, type StateCreator } from "zustand";
import { devtools, persist } from "zustand/middleware";
import { customSessionStorage } from "../storages/session.storage";
import { useWeddingBoundStore } from "../wedding";
//! Si se desea usar Firebase Storage crear el storage
// import { firebaseStorage } from "../storages/firebase.storage";

interface PersonState {
    firstName: string;
    lastName: string;
}

interface Actions {
    setFirstName: (value: string) => void;
    setLastName: (value: string) => void;
}

// Mi store
const storeAPI: StateCreator<PersonState & Actions, [['zustand/devtools', never]]> = (set) => ({
    firstName: 'Jonathan',
    lastName: 'Amaya',
    setFirstName: (value: string) => set(state => ({ firstName: value }), false, 'setFirstName'),
    setLastName: (value: string) => set(state => ({ lastName: value }), false, 'setLastName'),
});

// Persistencia en localStorage
export const usePersonState = create<PersonState & Actions>()(
    persist(
        devtools(
            storeAPI,
        ),
        {
            name: 'person-storage',
            storage: customSessionStorage
        }
    )
);


usePersonState.subscribe((nextState, previousState) => {
    // console.log('Person state changed:', nextState, previousState);
    const { firstName, lastName } = nextState;
    useWeddingBoundStore.getState().setFirstName(firstName);
    useWeddingBoundStore.getState().setLastName(lastName);
});