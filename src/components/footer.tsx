"use client"
import { Github, Linkedin, Mail } from "lucide-react"
import { useTranslations } from "next-intl"

export const Footer = () => {
    const t = useTranslations("footer")

    return (
        <footer className="py-8 px-4 border-t">
            <div className="container mx-auto max-w-6xl">
            <div className="flex flex-col md:flex-row justify-between items-center gap-4">
                <p className="text-muted-foreground">
                    {t("copyright")}
                </p>
                <div className="flex gap-6">
                <a href={`${process.env.NEXT_PUBLIC_GIT}`} target="_blank" rel="noopener noreferrer">
                    <Github className="w-5 h-5 hover:text-primary transition-colors" />
                </a>
                <a href={`${process.env.NEXT_PUBLIC_LINKDIN}`} target="_blank" rel="noopener noreferrer">
                    <Linkedin className="w-5 h-5 hover:text-primary transition-colors" />
                </a>
                <a href={`mailto:${process.env.NEXT_PUBLIC_MAIL}`}>
                    <Mail className="w-5 h-5 hover:text-primary transition-colors" />
                </a>
                </div>
            </div>
            </div>
        </footer>
    )
}