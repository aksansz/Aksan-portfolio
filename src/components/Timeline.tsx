
import { Calendar, MapPin, Award } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const Timeline = () => {
  const experiences = [
    {
      id: 1,
      company: "TUSAnaliz",
      role: "Lead Product Engineer",
      location: "Turkey",
      period: "Jun 2025 - Current",
      achievements: [
        "Rebuilt a TUS exam preparation product from scratch after the previous version kept losing users over performance, UX and missing features — now serving 1,500+ active subscribers, all acquired since the relaunch, and handling 5,000+ daily question answers",
        "Owned scope, prioritization, architecture and delivery, setting priorities in regular sessions with the customer",
        "Delivered 200-question mock exams with detailed topic and subtopic-level analytics",
        "Designed and implemented backend services using .NET 10, Entity Framework Core, and MySQL, modeling complex exam workflows and processing 100,000+ user answer records with strong focus on data integrity, validation, and consistency across edge cases like duplicate submissions and partial sync scenarios",
        "Built a fault-tolerant exam session system ensuring user answers remain secure during interruptions such as app crashes or network issues, using device-side persistence and server synchronization",
        "Developed analytics features including topic-based performance insights, favorite question tracking, and filtered review flows to support personalized learning",
        "Built a React-based admin panel for managing editorial content (blog system with categories and rich-text pages) and monitoring analytics, including topic-level performance breakdowns and per-user exam statistics",
        "Instrumented product analytics to track user activity, exam completion, and engagement patterns"
      ],
      skills: ["React Native", "Expo", ".NET 10", "Entity Framework", "MySQL", "React"],
      isActive: true,
      color: "from-emerald-500 to-teal-500"
    },
    {
      id: 2,
      company: "AppNovaStudio",
      role: "Founding Engineer",
      location: "USA",
      period: "Oct 2024 - May 2025",
      achievements: [
        "Co-developed and launched two products from zero, sharing product and technical decisions with a co-founder: Yes-No-Stories (Swift iOS app with story puzzles in a guided Yes/No flow — filters, ratings, audio, localization, in-app purchases, and small backend tasks hosted on Firebase) and UniPadel, formerly Tennist (cross-platform tennis community app on iOS and Android using React, TypeScript, Capacitor, and Supabase with matches, open play, rankings, chat, and push)",
        "Defined UniPadel's requirements by interviewing clubs, courts and players",
        "Implemented a robust data persistence system using CoreData and CloudKit, enabling seamless offline functionality and cross-device data synchronization for user progress and preferences",
        "Integrated multiple cloud services (iCloud, Firebase, RevenueCat) to create a comprehensive backend infrastructure and in-app purchase management",
        "Built Supabase-powered match, profile, and chat features with live UI updates, plus in-app and device notifications that open the correct in-app flow so important match and community events finish reliably"
      ],
      skills: ["Swift", "React", "TypeScript", "Capacitor", "Supabase", "CoreData", "CloudKit", "Firebase", "RevenueCat"],
      isActive: false,
      color: "from-blue-500 to-indigo-500"
    },
    {
      id: 3,
      company: "BLOSSOMIC",
      role: "Software Engineer",
      location: "Germany",
      period: "July 2023 - May 2024",
      achievements: [
        "Led the optimization of a smart home systems mobile app using .NET framework, collaborating with teams from Taiwan and Germany",
        "Customized user authentication based on whether the devices had single or multiple connection socket",
        "Designed the entire UI responsively to meet customer demands"
      ],
      skills: [".NET", "Blazor", "MAUI", "MSSQL", "MySQL", "UI/UX"],
      isActive: false,
      color: "from-purple-500 to-pink-500"
    },
    {
      id: 4,
      company: "NPSolution-Speedletix",
      role: "Software Engineer",
      location: "Germany",
      period: "Jun 2022 - July 2023",
      achievements: [
        "Developed 6 different .Net Blazor Webassembly applications spanning health, entertainment, and sports sectors",
        "Developed a real-time chat module using SignalR, enhancing user interaction with instant messaging and seamless data synchronization"
      ],
      skills: ["C#", ".NET", "Blazor", "SignalR", "WebAssembly", "MAUI"],
      isActive: false,
      color: "from-orange-500 to-red-500"
    }
  ];

  return (
    <section className="py-24 px-4 bg-gradient-to-br from-slate-50 to-gray-100 dark:from-slate-900 dark:to-slate-800">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-20">
          <h2 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-slate-900 to-slate-600 dark:from-white dark:to-slate-300 bg-clip-text text-transparent mb-6">
            Work Experience
          </h2>
          <p className="text-base text-slate-600 dark:text-slate-400 max-w-3xl mx-auto">
            Building innovative solutions across diverse industries
          </p>
        </div>
        
        <div className="relative">
          {/* Modern timeline line */}
          <div className="absolute left-8 top-0 bottom-0 w-1 bg-gradient-to-b from-emerald-500 via-blue-500 to-purple-500 rounded-full"></div>
          
          <div className="space-y-16">
            {experiences.map((exp, index) => (
              <div key={exp.id} className="relative flex items-start gap-8">
                {/* Enhanced timeline dot */}
                <div className={`relative z-10 w-6 h-6 rounded-full bg-gradient-to-r ${exp.color} shadow-lg ring-4 ring-white dark:ring-slate-800`}>
                  {exp.isActive && (
                    <div className="absolute inset-0 rounded-full bg-gradient-to-r from-emerald-500 to-teal-500 animate-pulse"></div>
                  )}
                </div>
                
                {/* Enhanced content card */}
                <Card className="flex-1 hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 border-0 shadow-lg bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm">
                  <CardContent className="p-8">
                    <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-6">
                      <div className="space-y-2">
                        <div className="flex items-center gap-3">
                          <h3 className="text-xl md:text-2xl font-bold text-slate-800 dark:text-white">
                            {exp.role}
                          </h3>
                          {exp.isActive && (
                            <div className={`px-3 py-1 bg-gradient-to-r ${exp.color} text-white text-xs font-semibold rounded-full flex items-center gap-1`}>
                              <Award className="h-3 w-3" />
                              Current
                            </div>
                          )}
                        </div>
                        <p className={`text-lg md:text-xl font-bold bg-gradient-to-r ${exp.color} bg-clip-text text-transparent`}>
                          {exp.company}
                        </p>
                      </div>
                      <div className="flex flex-col lg:text-right text-slate-600 dark:text-slate-400 mt-4 lg:mt-0 space-y-2">
                        <div className="flex items-center gap-2 lg:justify-end">
                          <Calendar className="h-4 w-4" />
                          <span className="font-semibold text-sm">{exp.period}</span>
                        </div>
                        <div className="flex items-center gap-2 lg:justify-end">
                          <MapPin className="h-4 w-4" />
                          <span className="text-sm">{exp.location}</span>
                        </div>
                      </div>
                    </div>
                    
                    {/* Skills Section */}
                    <div className="mb-6">
                      <div className="flex flex-wrap gap-2">
                        {exp.skills.map((skill, skillIndex) => (
                          <Badge
                            key={skillIndex}
                            variant="secondary"
                            className="text-sm font-medium"
                          >
                            {skill}
                          </Badge>
                        ))}
                      </div>
                    </div>
                    
                    <div className="space-y-4">
                      {exp.achievements.map((achievement, achievementIndex) => (
                        <div key={achievementIndex} className="flex items-start gap-4 p-4 bg-gradient-to-r from-slate-50 to-slate-100 dark:from-slate-700 dark:to-slate-600 rounded-lg hover:scale-105 transition-all duration-200">
                          <div className={`w-3 h-3 bg-gradient-to-r ${exp.color} rounded-full mt-2 flex-shrink-0 shadow-sm`}></div>
                          <span className="text-slate-700 dark:text-slate-300 leading-relaxed font-medium">
                            {achievement}
                          </span>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Timeline;
