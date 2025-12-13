import { PremiumHeader } from "@/components/shared/premium-header"
import { TrainingModuleCard } from "@/components/teachers/training-module-card"

const modules = [
    {
        title: "Montessori Methodology",
        description: "Comprehensive guide to Montessori principles, EPL, Sensorial, Math, and Language.",
        progress: 75,
        lessons: 40,
        completedLessons: 30,
        quizzes: 10,
        completedQuizzes: 8,
        practical: 5,
        completedPractical: 3
    },
    {
        title: "Child Psychology",
        description: "Understanding child development stages, behavioral patterns, and emotional needs.",
        progress: 45,
        lessons: 25,
        completedLessons: 12,
        quizzes: 5,
        completedQuizzes: 2,
        practical: 2,
        completedPractical: 0
    },
    {
        title: "Classroom Management",
        description: "Techniques for maintaining a disciplined, engaging, and safe learning environment.",
        progress: 90,
        lessons: 15,
        completedLessons: 15,
        quizzes: 3,
        completedQuizzes: 3,
        practical: 3,
        completedPractical: 2
    },
    {
        title: "ECE Fundamentals",
        description: "Basics of Early Childhood Education, curriculum planning, and assessment strategies.",
        progress: 30,
        lessons: 20,
        completedLessons: 6,
        quizzes: 4,
        completedQuizzes: 1,
        practical: 2,
        completedPractical: 0
    }
]

export default function TrainingPage() {
    return (
        <div className="space-y-6 pb-10">
            <PremiumHeader
                title="Training & Development"
                subtitle="Track progress across all mandatory training modules."
            />

            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                {modules.map((mod, i) => (
                    <TrainingModuleCard key={i} module={mod} />
                ))}
            </div>
        </div>
    )
}
