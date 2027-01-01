
import { Mail, Phone, MapPin, Github, Linkedin } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const Contact = () => {
  return (
    <section className="py-20 px-4 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white">
      <div className="max-w-5xl mx-auto text-center">
        <div className="mb-12">
          <h2 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-white to-slate-300 bg-clip-text text-transparent mb-4">
            Let's Connect
          </h2>
          <p className="text-base text-slate-300 max-w-3xl mx-auto">
            Ready to bring innovative ideas to life? Let's discuss your next project and create something amazing together.
          </p>
        </div>
        
        <div className="mb-12">
          <h3 className="text-xl font-bold text-white mb-6">Contact Information</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Card className="bg-slate-800/50 border-slate-700 hover:bg-slate-700/50 transition-all duration-300">
              <CardContent className="p-4 text-center">
                <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-xl flex items-center justify-center mx-auto mb-3">
                  <Mail className="h-6 w-6 text-white" />
                </div>
                <a 
                  href="mailto:abdullahaksan0@gmail.com" 
                  className="text-slate-300 hover:text-white transition-colors text-base"
                >
                  abdullahaksan0@gmail.com
                </a>
              </CardContent>
            </Card>
            
            <Card className="bg-slate-800/50 border-slate-700 hover:bg-slate-700/50 transition-all duration-300">
              <CardContent className="p-4 text-center">
                <div className="w-12 h-12 bg-gradient-to-r from-emerald-500 to-teal-600 rounded-xl flex items-center justify-center mx-auto mb-3">
                  <Phone className="h-6 w-6 text-white" />
                </div>
                <a 
                  href="tel:+905057422442" 
                  className="text-slate-300 hover:text-white transition-colors text-base"
                >
                  +90 5057422442
                </a>
              </CardContent>
            </Card>
            
            <Card className="bg-slate-800/50 border-slate-700 hover:bg-slate-700/50 transition-all duration-300">
              <CardContent className="p-4 text-center">
                <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-pink-600 rounded-xl flex items-center justify-center mx-auto mb-3">
                  <MapPin className="h-6 w-6 text-white" />
                </div>
                <span className="text-slate-300 text-base">Istanbul, Turkey</span>
              </CardContent>
            </Card>
          </div>
        </div>
        
        <div className="mb-12">
          <h3 className="text-xl font-bold text-white mb-6">Connect With Me</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3 max-w-3xl mx-auto">
            <Button
              variant="outline"
              className="h-12 text-base border-slate-600 bg-slate-800/50 text-slate-300 hover:bg-slate-700/50 hover:text-white hover:border-slate-400 rounded-xl transition-all duration-300"
              onClick={() => window.open('https://github.com/aksansz', '_blank')}
            >
              <Github className="h-5 w-5 mr-2" />
              GitHub
            </Button>
            
            <Button
              variant="outline"
              className="h-12 text-base border-slate-600 bg-slate-800/50 text-slate-300 hover:bg-slate-700/50 hover:text-white hover:border-slate-400 rounded-xl transition-all duration-300"
              onClick={() => window.open('https://www.linkedin.com/in/aksanabdullah/', '_blank')}
            >
              <Linkedin className="h-5 w-5 mr-2" />
              LinkedIn
            </Button>
            
            <Button
              className="h-12 text-base bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white rounded-xl transition-all duration-300 transform hover:scale-105"
              onClick={() => window.open('mailto:abdullahaksan0@gmail.com')}
            >
              <Mail className="h-5 w-5 mr-2" />
              Email Me
            </Button>
          </div>
        </div>
        
        <div className="text-center text-slate-400">
          <p className="text-sm">&copy; 2024 Abdullah Aksan. All rights reserved.</p>
        </div>
      </div>
    </section>
  );
};

export default Contact;
