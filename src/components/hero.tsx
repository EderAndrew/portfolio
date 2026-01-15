"use client"
import { Button } from "@/components/ui/button"
import { useScroll } from "@/stores/scroll-store"
import { Github, Linkedin, Mail } from "lucide-react"
import { useTranslations } from "next-intl"
import Image from "next/image" 

export const Hero = () => {
    const t = useTranslations("hero")
    const { scrollToSection } = useScroll(state => state)

    return (
      <section id="home" className="pt-32 pb-20 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="flex flex-col md:flex-row items-center gap-12">
            <div className="flex-1 space-y-6">
              <div className="space-y-4 bg-red">
                <h2 className="text-4xl md:text-5xl font-bold">{t("greeting").split(",")[0]}, <span className="text-primary">{t("greeting").split(",")[1]}</span></h2>
                <p className="text-2xl text-muted-foreground">{t("title")}</p>
              </div>
              <p className="text-lg text-muted-foreground max-w-xl">
                {t("description")}
              </p>
              <div className="flex gap-4">
              {/*<Button>Ver Projetos</Button>*/}
              <Button variant="outline" onClick={() => scrollToSection('contact')}>{t("mail")}</Button>
            </div>
            <div className="flex gap-4 pt-4">
              <a href={`${process.env.NEXT_PUBLIC_GIT}`} target="_blank" rel="github">
                <Github className="w-6 h-6 hover:text-primary transition-colors cursor-pointer" />
              </a>
              <a href={`${process.env.NEXT_PUBLIC_LINKDIN}`} target="_blank" rel="github">
                <Linkedin className="w-6 h-6 hover:text-primary transition-colors cursor-pointer" />
              </a>
              <a href={`mailto:${process.env.NEXT_PUBLIC_MAIL}`}>
                <Mail className="w-6 h-6 hover:text-primary transition-colors cursor-pointer" />
              </a>
            </div>
            </div>
            <div className="flex-1 flex justify-center">
              <div className="relative">
                <div className="absolute inset-0 bg-primary/20 rounded-full blur-3xl"></div>
                <Image
                  width={0}
                  height={0}
                  src="/images/Devices-pana.svg"
                  alt="Developer workspace"
                  className="relative w-80 h-80 md:w-96 md:h-96 rounded-2xl object-cover shadow-2xl"
                />
              </div>
          </div>
          </div>
        </div>
      </section>
    )
}