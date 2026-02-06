import { Code, Lightbulb, Database, Cpu } from "lucide-react";

const highlights = [
  {
    icon: Code,
    title: "Programmimg Basics",
    description:
      "Undrstanding of C,C++, and Java",
  },
  {
    icon: Database,
    title: "Database Fundamental",
    description:
      "Ability to write basic SQL queries and understand tables.",
  },
  {
    icon: Cpu,
    title: "CS Core",
    description: "Knowledge of Operating System and Computer Fundamentals.",
  },
  {
    icon: Lightbulb,
    title: "Quick Learner",
    description:
      "Ready to adapt to new environments and learn modern frameworks.",
  },
];

export const About = () => {
  return (
    <section id="about" className="py-32 relative overflow-hidden">
      <div className="container mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Column */}
          <div className="space-y-8">
            <div className="animate-fade-in">
              <span className="text-secondary-foreground text-sm font-medium tracking-wider uppercase">
                About Me
              </span>
            </div>

            <h2 className="text-4xl md:text-5xl font-bold leading-tight animate-fade-in animation-delay-100 text-secondary-foreground">
              Building the future,
              <span className="font-serif italic font-normal text-white">
                {" "}
                one component at a time.
              </span>
            </h2>

            <div className="space-y-4 text-muted-foreground animate-fade-in animation-delay-200">
              <p>
                I am a recent BCA graduate eager to start my career in the
                 IT industry.I have spent my college years building a strong 
                 foundation in core computer science subjects and programming basics.
              </p>
              <p>
                I am comfortable working with C and C++ for logic building and have 
                a clear understanding of Core Java fundamentals. I also have a basic
                knowledge of SQL, allowing me to perform simple database queries and
                understand how data is organized. Along with programming, I have studied
                 the essentials of Operating Systems.
              </p>
              <p>
                I am a disciplined learner who is currently looking for an entry-level
                opportunity where I can apply my classroom knowledge to real-world 
                tasks and grow my technical skills
              </p>
            </div>

            <div className="glass rounded-2xl p-6 glow-border animate-fade-in animation-delay-300">
              <p className="text-lg font-medium italic text-foreground">
                "My motive is to bridge the gap between academic learning and industry practice.
                 I aim to use my foundation in C, Java, and SQL to build helpful applications
                 while constantly evolving my skills in a professional environment."
              </p>
            </div>
          </div>

          {/* Right Column - Hilights */}
          <div className="grid sm:grid-cols-2 gap-6">
            {highlights.map((item, idx) => (
              <div
                key={idx}
                className="glass p-6 rounded-2xl animate-fade-in"
                style={{ animationDelay: `${(idx + 1) * 100}ms` }}
              >
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 hover:bg-primary/20">
                  <item.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-lg font-semibold mb-2">{item.title}</h3>
                <p className="text-sm text-muted-foreground">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};