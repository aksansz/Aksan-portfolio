
import { Card, CardContent } from "@/components/ui/card";

const About = () => {
  return (
    <section className="py-16 px-4 bg-gradient-to-br from-slate-50 via-white to-slate-50 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900">
      <div className="max-w-4xl mx-auto">
        <Card className="relative overflow-hidden border-0 shadow-2xl bg-gradient-to-br from-white to-slate-50/50 dark:from-slate-800 dark:to-slate-900/50 backdrop-blur-sm">
          {/* Background decoration */}
          <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-blue-500/10 to-purple-500/10 rounded-bl-full"></div>
          <div className="absolute bottom-0 left-0 w-24 h-24 bg-gradient-to-tr from-emerald-500/10 to-teal-500/10 rounded-tr-full"></div>
          
          <CardContent className="p-12 relative z-10">
            <div className="text-center space-y-6">
              <div className="space-y-3">
                <h2 className="text-3xl font-bold bg-gradient-to-r from-slate-900 to-slate-600 dark:from-white dark:to-slate-300 bg-clip-text text-transparent">
                  About Me
                </h2>
                <div className="w-20 h-1 bg-gradient-to-r from-blue-500 to-purple-500 mx-auto rounded-full"></div>
              </div>
              
              <p className="text-base text-slate-700 dark:text-slate-300 leading-relaxed max-w-3xl mx-auto">
                I'm a product-minded full-stack engineer with{" "}
                <span className="font-semibold text-slate-900 dark:text-white">4+ years of experience</span>{" "}
                taking products from idea to production. Most recently, I rebuilt a subscription platform from
                scratch, now serving{" "}
                <span className="font-semibold text-slate-900 dark:text-white">1,500+ active subscribers</span>,
                processing{" "}
                <span className="font-semibold text-slate-900 dark:text-white">100,000+ data records</span>{" "}
                and handling{" "}
                <span className="font-semibold text-slate-900 dark:text-white">
                  5,000+ daily question answers
                </span>
                .
              </p>

              <p className="text-base text-slate-700 dark:text-slate-300 leading-relaxed max-w-3xl mx-auto">
                I drive product decisions from user and customer discovery to shipped features, and build
                systems that are scalable, reliable and crash-safe. I work AI-assisted with Claude Code, Codex
                and Cursor in a spec-driven workflow, reviewing every change.
              </p>

              <div className="grid sm:grid-cols-2 gap-3 max-w-3xl mx-auto pt-2 text-left">
                {[
                  { title: "Mobile Applications", desc: "iOS & cross-platform" },
                  { title: "Backend Systems", desc: ".NET, APIs, databases" },
                  { title: "Real-time Features", desc: "Chat, live updates" },
                  { title: "Analytics & Data", desc: "Data-driven systems" },
                ].map((item) => (
                  <div
                    key={item.title}
                    className="flex items-start gap-3 p-3 rounded-lg bg-white/60 dark:bg-slate-800/60 border border-slate-200/60 dark:border-slate-700/60"
                  >
                    <div className="mt-1 w-2 h-2 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 shrink-0" />
                    <div>
                      <p className="text-sm font-semibold text-slate-900 dark:text-white">{item.title}</p>
                      <p className="text-xs text-slate-600 dark:text-slate-400">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>

              <p className="text-sm italic text-slate-600 dark:text-slate-400 pt-2">
                I don't just build features — I build complete products.
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
};

export default About;
