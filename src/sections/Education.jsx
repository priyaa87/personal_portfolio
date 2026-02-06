import { ChevronLeft, ChevronRight, GraduationCap } from "lucide-react";
import { useState } from "react";

/* 1️⃣ CHANGE: testimonials → educationData */
const educationData = [
  {
    degree: "Bachelor of Computer Applications (BCA)",
    institution: "MJPRU , India",
    duration: "2022 – 2025",
    description:
      "Completed BCA with a focus on programming, web development, databases, and operating systems. Built a strong foundation in C, C++, SQL, and web technologies.",
  },
  {
    degree: "Senior Secondary (12th)",
    institution: "Florence Nightingale Public School",
    duration: "2021 – 2022",
    description:
      "Studied core subjects with an interest in computers and logical problem-solving.",
  },
  {
    degree: "Secondary (10th)",
    institution: "Florence Nightingale Public School",
    duration: "2019 – 2020",
    description:
      "Completed secondary education with emphasis on fundamentals and discipline.",
  },
];

/* 2️⃣ CHANGE: Component name */
export const Education = () => {
  const [activeIdx, setActiveIdx] = useState(0);

  const next = () => {
    setActiveIdx((prev) => (prev + 1) % educationData.length);
  };

  const previous = () => {
    setActiveIdx(
      (prev) => (prev - 1 + educationData.length) % educationData.length
    );
  };

  return (
    /* 3️⃣ CHANGE: section id */
    <section id="education" className="py-32 relative overflow-hidden">
      <div
        className="absolute top-1/2 left-1/2
        w-[800px] h-[800px] bg-primary/5
        rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2"
      />

      <div className="container mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-secondary-foreground text-sm font-medium tracking-wider uppercase animate-fade-in">
            Education
          </span>

          {/* 4️⃣ CHANGE: Heading text */}
          <h2 className="text-4xl md:text-5xl font-bold mt-4 mb-6 animate-fade-in animation-delay-100 text-secondary-foreground">
            My{" "}
            <span className="font-serif italic font-normal text-white">
              Academic Background
            </span>
          </h2>
        </div>

        {/* Education Carousel */}
        <div className="max-w-4xl mx-auto">
          <div className="relative">
            <div className="glass p-8 rounded-3xl md:p-12 glow-border animate-fade-in animation-delay-200">
              
              {/* 5️⃣ CHANGE: Icon */}
              <div className="absolute -top-4 left-8 w-12 h-12 rounded-full bg-primary flex items-center justify-center">
                <GraduationCap className="w-6 h-6 text-primary-foreground" />
              </div>

              {/* Education Content */}
              <h3 className="text-2xl md:text-3xl font-semibold mb-2 pt-4">
                {educationData[activeIdx].degree}
              </h3>

              <p className="text-muted-foreground mb-2">
                {educationData[activeIdx].institution}
              </p>

              <p className="text-sm text-muted-foreground mb-6">
                {educationData[activeIdx].duration}
              </p>

              <p className="text-lg leading-relaxed">
                {educationData[activeIdx].description}
              </p>
            </div>

            {/* Navigation */}
            <div className="flex items-center justify-center gap-4 mt-8">
              <button
                className="p-3 rounded-full glass hover:bg-primary/10 hover:text-primary transition-all"
                onClick={previous}
              >
                <ChevronLeft />
              </button>

              <div className="flex gap-2">
                {educationData.map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveIdx(idx)}
                    className={`w-2 h-2 rounded-full transition-all duration-300 ${
                      idx === activeIdx
                        ? "w-8 bg-primary"
                        : "bg-muted-foreground/30 hover:bg-muted-foreground/50"
                    }`}
                  />
                ))}
              </div>

              <button
                onClick={next}
                className="p-3 rounded-full glass hover:bg-primary/10 hover:text-primary transition-all"
              >
                <ChevronRight />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};