"use client"
import { skills } from "@/lib/skills"
import { SkillCard } from "@/components/skills/skill-card"
import { useTranslations } from "next-intl"

export const Skills = () => {
    const t = useTranslations("skills")

    return (
        <section id="skill" className="py-20 px-4">
            <div className="container mx-auto max-w-6xl">
                <h2 className="text-4xl font-bold mb-12">{t("title")}</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {skills.map(item => (
                        <SkillCard key={item.category} skill={item}/>
                        ))}
                </div>
            </div>
        </section>
    )
}