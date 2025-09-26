import { StateCreator } from "zustand";

export interface ConfirmationSlice {
    confirmed: boolean;
    toggleConfirmed?: () => void;
}

export const createConfirmationSlice: StateCreator<ConfirmationSlice> = (set) => ({
    confirmed: false,
    toggleConfirmed: () => set((state) => ({ confirmed: !state.confirmed }))
});