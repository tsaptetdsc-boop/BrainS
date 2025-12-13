import Link from "next/link"
import { BookOpen } from "lucide-react"
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

interface CourseCardProps {
    id: string
    title: string
    description: string
    chapterCount: number
    progress: number
    category: string
    imageUrl?: string
}

export const CourseCard = ({
    id,
    title,
    description,
    chapterCount,
    progress,
    category,
}: CourseCardProps) => {
    return (
        <Link href={`/courses/${id}`}>
            <Card className="hover:shadow-lg transition cursor-pointer overflow-hidden border-b-4 border-b-secondary">
                <div className="aspect-video relative w-full bg-slate-200">
                    {/* Placeholder for image */}
                    <div className="absolute inset-0 flex items-center justify-center text-muted-foreground">
                        Course Image
                    </div>
                </div>
                <CardHeader>
                    <div className="text-xs font-bold text-primary mb-1 uppercase tracking-wide">{category}</div>
                    <CardTitle className="line-clamp-2 md:text-lg">{title}</CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="text-sm text-muted-foreground line-clamp-2">
                        {description}
                    </div>
                    <div className="mt-4 flex items-center text-sm font-medium">
                        <BookOpen className="mr-2 h-4 w-4" />
                        {chapterCount} Modules
                    </div>
                </CardContent>
                <CardFooter className="flex justify-between items-center">
                    <div className="w-full bg-slate-100 rounded-full h-2 mr-4">
                        <div className="bg-primary h-2 rounded-full" style={{ width: `${progress}%` }} />
                    </div>
                    <span className="text-xs text-muted-foreground">{progress}%</span>
                </CardFooter>
            </Card>
        </Link>
    )
}
