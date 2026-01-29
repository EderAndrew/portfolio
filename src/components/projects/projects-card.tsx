import { ExternalLink, Github } from "lucide-react";
import { Badge } from "../ui/badge";
import { Button } from "../ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "../ui/card";
import { TProjects } from "@/types/projects";
import { useLocale } from "@/stores/locale-store";

type Props = {
  project: TProjects;
};

export const ProjectCard = ({ project }: Props) => {
  const { locale } = useLocale((state) => state);

  return (
    <Card className="flex flex-col hover:shadow-lg transition-shadow">
      <CardHeader>
        <CardTitle className="text-xl">
          {locale === "pt" ? project.title : project.enTitle}
        </CardTitle>
        <CardDescription>
          {locale === "pt" ? project.description : project.enDescription}
        </CardDescription>
      </CardHeader>
      <CardContent className="flex-1 flex flex-col justify-between gap-4">
        <div className="flex flex-wrap gap-2">
          {project.technologies.map((tech) => (
            <Badge key={tech} variant="outline" className="text-xs">
              {tech}
            </Badge>
          ))}
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" asChild className="flex-1">
            <a href={project.link} target="_blank" rel="noopener noreferrer">
              <Github className="w-4 h-4 mr-2" />
              {locale === "pt" ? "Código" : "Code"}
            </a>
          </Button>
          {project.demo && (
            <Button size="sm" asChild className="flex-1">
              <a href={project.demo} target="_blank" rel="noopener noreferrer">
                <ExternalLink className="w-4 h-4 mr-2" />
                Demo
              </a>
            </Button>
          )}
        </div>
      </CardContent>
    </Card>
  );
};
