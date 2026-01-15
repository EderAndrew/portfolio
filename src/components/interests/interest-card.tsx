import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { useLocale } from "@/stores/locale-store"
import { Interest } from "@/types/interests"

type Props = {
    interest: Interest
}

export const InterestCard = ({ interest }:Props) => {
    const Icon = interest.icon;
    const { locale } = useLocale(state => state)

    return (
        <Card className="hover:shadow-lg transition-shadow">
            <CardHeader>
                <div className="flex items-center gap-3">
                    <div className="p-2 bg-primary/10 rounded-lg">
                        <Icon className="w-6 h-6 text-primary" />
                    </div>
                    <CardTitle>{locale === 'pt' ? interest.name : interest.enName}</CardTitle>
                </div>
            </CardHeader>
            <CardContent>
                <p className="text-muted-foreground">{locale === 'pt' ? interest.description : interest.enDescription}</p>
            </CardContent>
        </Card>
    )
}