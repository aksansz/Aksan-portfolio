
import { GraduationCap, Calendar, MapPin } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const Education = () => {
  return (
    <section className="py-20 px-4 bg-gradient-to-br from-slate-50 to-gray-100 dark:from-slate-900 dark:to-slate-800">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-slate-900 to-slate-600 dark:from-white dark:to-slate-300 bg-clip-text text-transparent mb-4">
            Education
          </h2>
        </div>
        
        <Card className="hover:shadow-xl transition-all duration-500 transform hover:-translate-y-1 border-0 shadow-lg bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm">
          <CardContent className="p-6">
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
              <div className="space-y-1">
                <h3 className="text-xl md:text-2xl font-bold text-slate-800 dark:text-white">
                  Computer Educational Technology
                </h3>
                <p className="text-lg md:text-xl font-semibold bg-gradient-to-r from-blue-500 to-indigo-600 bg-clip-text text-transparent">
                  Bogazici University, Turkey
                </p>
              </div>
              <div className="flex flex-col lg:text-right text-slate-600 dark:text-slate-400 mt-3 lg:mt-0 space-y-1">
                <div className="flex items-center gap-2 lg:justify-end">
                  <Calendar className="h-4 w-4" />
                  <span className="font-medium text-sm">2016 - 2022</span>
                </div>
                <div className="flex items-center gap-2 lg:justify-end">
                  <GraduationCap className="h-4 w-4" />
                  <span className="text-sm">Undergraduate Degree</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
};

export default Education;
