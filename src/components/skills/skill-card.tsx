import { Skill } from "@/types/skill"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

type Props = {
    skill: Skill
}

export const SkillCard = ({ skill }:Props) => {
    const Icon = skill.icon;
    return (
        <Card className="hover:shadow-lg transition-shadow">
            <CardHeader>
                <div className="flex items-center gap-3">
                    <div className="p-2 bg-primary/10 rounded-lg">
                        <Icon className="w-6 h-6 text-primary" />
                    </div>
                    <CardTitle>{skill.category}</CardTitle>
                </div>
            </CardHeader>
            <CardContent>
                <div className="flex flex-wrap gap-2">
                    {skill.items.map((item) => (
                    <Badge key={item} variant="secondary" className="px-3 py-1">
                        {item}
                    </Badge>
                    ))}
                </div>
            </CardContent>
        </Card>
    )
}