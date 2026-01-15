"use client"

import { Separator } from "@/components/ui/separator"
import { Button } from "./ui/button"
import { HeaderMenu } from "@/lib/header-menu"
import { useLocale } from "@/stores/locale-store"
import { ModeToggle } from "./theme-toogle"
import { useScroll } from "@/stores/scroll-store"

export const Header = () => {
    const itemMenu = HeaderMenu
    const { locale, setLocale } = useLocale(state => state)
    const { scrollToSection } = useScroll(state => state)
    
    return (
        <header>
            <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b">
                <div className="container mx-auto px-4 py-4">
                    <div className="flex justify-between items-center">
                        <h1 className="text-xl font-bold">AndrewPortfolio</h1>
                        <div className="hidden md:flex gap-4">
                            <Button variant="outline" onClick={()=>setLocale(locale === "pt" ? "en" : "pt")}>{locale}</Button>
                            <ModeToggle />
                            {itemMenu.map(item => (
                                <Button 
                                    key={item.id}
                                    onClick={() => scrollToSection(item.id)}
                                    variant="ghost"
                                    className="capitalize hover:text-primary transition-colors"
                                >{locale === 'pt' ? item.title : item.enTitle}</Button>
                            ))}
                        </div>
                    </div>
                </div>
            </nav>
            <Separator className="my-4"/>
        </header>
    )
}