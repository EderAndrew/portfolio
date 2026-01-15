"use client"
import { Button } from "@/components/ui/button"
import { Linkedin, Mail } from "lucide-react"
import { useTranslations } from "next-intl"

export const Contact = () => {
    const t = useTranslations("contact")
    
    return (
        <section id="contact" className="py-20 px-4 bg-secondary/30">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center space-y-6">
            <h2 className="text-4xl font-bold">{t("title")}</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              {t("description")}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-6">
              <Button size="lg" asChild>
                <a href={`mailto:${process.env.NEXT_PUBLIC_MAIL}`}>
                  <Mail className="w-5 h-5 mr-2" />
                  {t("mail")}
                </a>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <a href={`${process.env.NEXT_PUBLIC_LINKDIN}`} target="_blank" rel="noopener noreferrer">
                  <Linkedin className="w-5 h-5 mr-2" />
                  LinkedIn
                </a>
              </Button>
            </div>
          </div>
        </div>
      </section>
    )
}