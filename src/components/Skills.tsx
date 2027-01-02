
import { Bot, Code, Database, Cloud, Package, Wrench } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const Skills = () => {
  const skillCategories = [
    {
      id: 1,
      title: "Languages",
      icon: Code,
      skills: ["C#", "Swift", "TypeScript", "React Native", "HTML", "CSS"],
      color: "from-emerald-500 to-teal-600"
    },
    {
      id: 2,
      title: "Frameworks & Libraries",
      icon: Wrench,
      skills: [".NET Core", "ASP.NET MVC", "Entity Framework", "Blazor", "MAUI", "React", "Vue.js", "Capacitor", "Vite", "CoreData", "CloudKit", "Unity"],
      color: "from-blue-500 to-indigo-600"
    },
    {
      id: 3,
      title: "Databases",
      icon: Database,
      skills: ["MSSQL", "MySQL", "PostgreSQL"],
      color: "from-purple-500 to-pink-600"
    },
    {
      id: 4,
      title: "Cloud & Tools",
      icon: Cloud,
      skills: ["Azure", "AWS", "Firebase", "Supabase", "RevenueCat", "Visual Studio", "VSCode", "Git", "GitHub Actions", "Docker", "Azure DevOps"],
      color: "from-orange-500 to-red-600"
    },
    {
      id: 5,
      title: "Product",
      icon: Package,
      skills: ["Product Analytics", "Subscriptions & In-App Purchases", "Push Notifications", "Offline-First", "Real-Time Systems"],
      color: "from-cyan-500 to-blue-600"
    },
    {
      id: 6,
      title: "AI-Assisted Development",
      icon: Bot,
      skills: ["Claude Code", "Codex", "Cursor", "Spec-Driven Agentic Workflows"],
      color: "from-violet-500 to-purple-600"
    }
  ];

  return (
    <section className="py-24 px-4 bg-gradient-to-br from-slate-50 to-gray-100 dark:from-slate-900 dark:to-slate-800">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <h2 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-slate-900 to-slate-600 dark:from-white dark:to-slate-300 bg-clip-text text-transparent mb-6">
            Technical Expertise
          </h2>
          <p className="text-base text-slate-600 dark:text-slate-400 max-w-3xl mx-auto">
            A comprehensive toolkit for building modern, scalable applications
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skillCategories.map((category) => {
            const IconComponent = category.icon;
            return (
              <Card key={category.id} className="group hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 border-0 shadow-lg bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm">
                <CardHeader className="text-center pb-6">
                  <div className={`w-16 h-16 bg-gradient-to-r ${category.color} rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                    <IconComponent className="h-8 w-8 text-white" />
                  </div>
                  <CardTitle className="text-lg md:text-xl text-slate-800 dark:text-white font-bold">
                    {category.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {category.skills.map((skill, index) => (
                      <div
                        key={index}
                        className="px-4 py-2 bg-gradient-to-r from-slate-100 to-slate-200 dark:from-slate-700 dark:to-slate-600 text-slate-700 dark:text-slate-300 rounded-lg text-sm font-semibold hover:scale-105 transition-all duration-200 cursor-default shadow-sm"
                      >
                        {skill}
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Skills;
