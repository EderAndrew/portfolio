import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Interest } from "@/types/interests"

type Props = {
    interest: Interest
}

export const InterestCard = ({ interest }:Props) => {
    const Icon = interest.icon;
    return (
        <Card className="hover:shadow-lg transition-shadow">
            <CardHeader>
                <div className="flex items-center gap-3">
                    <div className="p-2 bg-primary/10 rounded-lg">
                        <Icon className="w-6 h-6 text-primary" />
                    </div>
                    <CardTitle>{interest.name}</CardTitle>
                </div>
            </CardHeader>
            <CardContent>
                <p className="text-muted-foreground">{interest.description}</p>
            </CardContent>
        </Card>
    )
}