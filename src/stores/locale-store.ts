import { create } from "zustand"

type State = {
    locale: string
}

type Action = {
    setLocale: (locale: State["locale"]) => void
}

export const useLocale = create<State & Action>((set) => ({
    locale: "pt",
    setLocale: (locale) => set(() => ({ locale: locale }))
}))