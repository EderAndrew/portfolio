"use client"
import { interests } from "@/lib/interests"
import { InterestCard } from "@/components/interests/interest-card"
import { useTranslations } from "next-intl"

export const Interests = () => {
    const t = useTranslations("interests")

    return (
        <section id="interest" className="py-20 px-4">
            <div className="container mx-auto max-w-6xl">
            <h2 className="text-4xl font-bold mb-12">{t("title")}</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {interests.map(item => (
                <InterestCard key={item.name} interest={item}/>
                ))}
            </div>
            </div>
        </section>
    )
}