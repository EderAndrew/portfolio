import { create } from "zustand";

type States = {
    activeSection: string
}

type Actions = {
    scrollToSection: (id: string) => void
}

export const useScroll = create<States & Actions>()(set => ({
    activeSection: "home",
    scrollToSection: (id) => {
        set(() => ({ activeSection: id }));
        const element = document.getElementById(id);
        element?.scrollIntoView({ behavior: 'smooth' });
    }
}))