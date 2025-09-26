import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface Bear {
    id: number;
    name: string;
}

interface BearsState {
    blackBears: number;
    polarBears: number;
    pandaBears: number;

    bears: Bear[];

    increaseBlackBears: (by: number) => void;
    increasePolarBears: (by: number) => void;
    increasePandaBears: (by: number) => void;

    // computed: {
    //     totalBears: number;
    // }

    totalBears: () => number;

    doNothing: () => void;
    addBear: () => void;
    clearBears: () => void;
}

export const useBearsStore = create<BearsState>()(
    persist(
        (set, get) => ({
            blackBears: 10,
            polarBears: 5,
            pandaBears: 1,

            bears: [
                { id: 1, name: 'Oso #1' },
                { id: 2, name: 'Oso #2' },
                { id: 3, name: 'Oso #3' },
            ],

            increaseBlackBears: (by) => set(state => ({ blackBears: state.blackBears + by })),
            increasePolarBears: (by) => set(state => ({ polarBears: state.polarBears + by })),
            increasePandaBears: (by) => set(state => ({ pandaBears: state.pandaBears + by })),
            
            // !Esto generara un error por usar este middleware
            // computed: {
            //     get totalBears() {
            //         return get().blackBears + get().polarBears + get().pandaBears + get().bears.length;
            //     }
            // },

            totalBears: () => {
                return get().blackBears + get().polarBears + get().pandaBears + get().bears.length;
            },

            doNothing: () => set(state => ({ bears: [...state.bears] })),
            addBear: () => set(state => ({
                bears: [
                    ...state.bears,
                    { id: state.bears.length + 1, name: `Oso #${state.bears.length + 1}` }
                ]
            })),
            clearBears: () => set({ bears: [] }),
        }), {
        name: 'bears-storage',
    })
);
