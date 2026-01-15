"use client"
import { useTranslations } from "next-intl"

export const AboutMe = () => {
    const t = useTranslations("about")

    return(
        <section id="about" className="py-20 px-4 bg-secondary/30">
        <div className="container mx-auto max-w-6xl">
          <h2 className="text-4xl font-bold mb-8">{t("title")}</h2>
          <div className="space-y-4 text-lg text-muted-foreground max-w-3xl">
            <p>
              {t("description")}
            </p>
            <p>
              {t("approach")}
            </p>
            <p>
              {t("learning")}
            </p>
          </div>
        </div>
      </section>
    )
}