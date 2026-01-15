"use client"

import pt from "@/messages/pt-BR.json"
import en from "@/messages/en.json"
import { NextIntlClientProvider } from "next-intl"
import { useLocale } from "@/stores/locale-store"

export const TranslateToogle = ({children}:{children: React.ReactNode;}) => {
    const { locale } = useLocale(state => state)
    const messages = locale === 'pt' ? pt : en
    
    return(
        <NextIntlClientProvider
            locale={locale}
            messages={messages}
            timeZone="America/Sao_Paulo"
        >
            {children}
        </NextIntlClientProvider>
    )
}