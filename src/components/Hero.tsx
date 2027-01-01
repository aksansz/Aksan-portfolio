
import { ArrowDown, Download, Github, Mail, MapPin, Phone, Linkedin } from "lucide-react";
import { Button } from "@/components/ui/button";

const Hero = () => {
  const handleResumeDownload = () => {
    const link = document.createElement('a');
    link.href = '/lovable-uploads/7fdd0764-1d17-4024-b584-5020b8e62296.png';
    link.download = 'Abdullah_Aksan_Resume.png';
    link.target = '_blank';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <section className="min-h-screen flex items-center justify-center relative overflow-hidden pt-16">
      {/* Modern gradient background */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900"></div>
      
      {/* Animated background elements */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-20 w-64 h-64 bg-blue-200/30 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-indigo-200/20 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-purple-200/20 rounded-full blur-3xl animate-pulse delay-500"></div>
      </div>

      <div className="relative max-w-5xl mx-auto px-4 text-center space-y-10 animate-fade-in">
        {/* Available for opportunities badge */}
        <div className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-emerald-100 to-green-100 dark:from-emerald-900/30 dark:to-green-900/30 rounded-full border border-emerald-200 dark:border-emerald-700 mb-8 shadow-lg">
          <div className="w-3 h-3 bg-emerald-500 rounded-full animate-pulse shadow-lg"></div>
          <span className="text-emerald-700 dark:text-emerald-300 font-semibold text-sm">Available for new opportunities</span>
        </div>

        <div className="space-y-6">
          <div className="inline-block">
            <h1 className="text-4xl md:text-6xl font-bold bg-gradient-to-r from-slate-900 via-slate-700 to-slate-900 dark:from-white dark:via-slate-200 dark:to-white bg-clip-text text-transparent tracking-tight leading-tight">
              Abdullah Aksan
            </h1>
          </div>
          
          <div className="space-y-4">
            <p className="text-xl md:text-2xl font-semibold bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 dark:from-blue-400 dark:via-indigo-400 dark:to-purple-400 bg-clip-text text-transparent">
              I Build Scalable Mobile Apps & Backend Systems
            </p>
            <p className="text-base text-slate-500 dark:text-slate-400 max-w-2xl mx-auto leading-relaxed">
              Used by <span className="font-semibold text-slate-700 dark:text-slate-300">1,000+ users</span> • <span className="font-semibold text-slate-700 dark:text-slate-300">500,000+ data records</span> • <span className="font-semibold text-slate-700 dark:text-slate-300">10,000+ daily question answers</span>
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-8 text-slate-600 dark:text-slate-400">
            <div className="flex items-center gap-2 hover:text-slate-900 dark:hover:text-white transition-colors">
              <MapPin className="h-4 w-4" />
              <span className="font-medium text-sm">Istanbul, Turkey</span>
            </div>
            <div className="flex items-center gap-2 hover:text-slate-900 dark:hover:text-white transition-colors">
              <Phone className="h-4 w-4" />
              <span className="font-medium text-sm">+90 5057422442</span>
            </div>
            <div className="flex items-center gap-2 hover:text-slate-900 dark:hover:text-white transition-colors">
              <Mail className="h-4 w-4" />
              <span className="font-medium text-sm">abdullahaksan0@gmail.com</span>
            </div>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Button 
            onClick={handleResumeDownload}
            className="flex items-center gap-3 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white px-8 py-4 text-lg font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1"
          >
            <Download className="h-5 w-5" />
            Download Resume
          </Button>
          
          <Button 
            variant="outline" 
            className="flex items-center gap-3 border-2 border-slate-300 hover:border-slate-400 text-slate-700 hover:text-slate-900 dark:border-slate-600 dark:text-slate-300 dark:hover:text-white px-8 py-4 text-lg font-semibold rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800 transition-all duration-300 transform hover:-translate-y-1"
            onClick={() => window.open('https://github.com/aksansz', '_blank')}
          >
            <Github className="h-5 w-5" />
            GitHub Profile
          </Button>
          
          <Button 
            variant="outline" 
            className="flex items-center gap-3 border-2 border-blue-300 hover:border-blue-400 text-blue-700 hover:text-blue-900 dark:border-blue-600 dark:text-blue-400 dark:hover:text-blue-300 px-8 py-4 text-lg font-semibold rounded-xl hover:bg-blue-50 dark:hover:bg-blue-900/20 transition-all duration-300 transform hover:-translate-y-1"
            onClick={() => window.open('https://www.linkedin.com/in/aksanabdullah/', '_blank')}
          >
            <Linkedin className="h-5 w-5" />
            LinkedIn Profile
          </Button>
        </div>

        <div className="pt-12 animate-bounce">
          <ArrowDown className="h-8 w-8 text-slate-400 mx-auto" />
        </div>
      </div>
    </section>
  );
};

export default Hero;
