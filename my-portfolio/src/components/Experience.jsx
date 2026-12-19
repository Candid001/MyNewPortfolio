import React from "react";
import {
  Briefcase,
  Calendar,
  MapPin,
  ChevronRight,
  Code2,
  Users,
  GraduationCap,
  Laptop,
} from "lucide-react";

const Experience = () => {
  const experiences = [
    {
      id: "geotopup-general-manager",
      role: "General Manager",
      icon: Users,
      promoted: true,
      company: "Geotopup Technology Solutions",
      location: "Ibadan, Nigeria",
      period: "Feb 2025 – Jan 2026",
      description:
        "Promoted from Software Engineer to General Manager, overseeing daily business operations, digital service delivery, and coordination between technical and operational teams.",
      highlights: [
        "Coordinated cross-functional teams to maintain reliable digital payment services and customer support.",
        "Translated business objectives into operational plans, establishing project priorities, timelines, and performance expectations.",
        "Monitored platform performance, transaction workflows, and customer feedback to identify opportunities for improvement.",
        "Worked closely with technical teams to align product development with customer needs and business objectives.",
      ],
      skills: [
        "Project Management",
        "Team Leadership",
        "Business Operations",
        "Strategic Planning",
        "Product Delivery",
        "Performance Monitoring",
      ],
    },

    {
      id: "geotopup-software-engineer",
      role: "Software Engineer (Frontend)",
      company: "Geotopup Technology Solutions",
      icon: Code2,
      promoted: true,
      location: "Ibadan, Nigeria",
      period: "Nov 2023 – Feb 2025",
      description:
        "Developed responsive web applications for fintech, utility payments, open banking, and enterprise management systems using React, Next.js, and TypeScript.",
      highlights: [
        "Built a multi-service utility payment platform covering electricity, airtime, internet, and cable TV payments, increasing transaction success rates by 35% and reducing customer complaints by 25%.",
        "Integrated wallet funding and transaction history features with REST APIs, contributing to a 20% increase in returning users within three months.",
        "Developed a reusable UI component library to improve consistency and reduce development time across payment modules.",
        "Built React and TypeScript interfaces for Celergate, including Endoz open banking integration and the Disbuz payout module.",
        "Contributed to the development of an HR management system covering employee onboarding, leave management, and employee records.",
      ],
      skills: [
        "React",
        "Next.js",
        "TypeScript",
        "JavaScript",
        "REST APIs",
        "Component Architecture",
        "Responsive Design",
        "Fintech",
      ],
    },

    {
      id: "geotopup-frontend-intern",
      role: "Frontend Development Intern",
      company: "Geotopup Technology Solutions",
      icon: Laptop,
      location: "Remote",
      period: "2023",
      description:
        "Gained practical experience in frontend engineering by developing interactive interfaces for internal business applications and collaborating with experienced developers.",
      highlights: [
        "Built reusable React components for an internal ticketing system with real-time tracking, calendar views, and integrated messaging.",
        "Developed frontend interfaces for an AI-powered commodity grading system that displayed computer vision results.",
        "Implemented state management using Zustand and Redux across HR and budgeting applications.",
        "Progressed to a full-time Software Engineer position following the internship.",
      ],
      skills: [
        "React",
        "JavaScript",
        "Zustand",
        "Redux",
        "Data Visualization",
        "UI Development",
      ],
    },

    {
      id: "temitope-computer-science",
      role: "Computer Science Teacher (NYSC)",
      icon: GraduationCap,
      company: "Temitope Secondary School",
      location: "Ilorin, Nigeria",
      period: "Dec 2022 – Oct 2023",
      description:
        "Taught computer science and digital literacy while introducing secondary school students to programming and practical web development.",
      highlights: [
        "Designed and delivered computer science and ICT lessons to over 30 students, improving the average pass rate by 15%.",
        "Mentored 25 students through a coding club focused on practical programming and collaborative problem-solving.",
        "Guided students in developing two functional web applications for school administration.",
      ],
      skills: [
        "Technical Instruction",
        "Mentorship",
        "Web Development",
        "Problem Solving",
        "Communication",
      ],
    },
    {
  id: 'naijabiography-content-writer',
  role: 'SEO Content Writer',
  company: 'Naijabiography',
  location: 'Ibadan, Nigeria',
  period: 'Jan 2022 – Nov 2022',
  description:
    'Researched and produced engaging biographical content while applying SEO principles to improve organic visibility and audience engagement.',
  highlights: [
    'Increased organic traffic and reader engagement by 22% through keyword integration and reader-focused content.',
    'Developed a structured editorial style guide that reduced content revision time by 18%.',
    'Collaborated with the editorial team to research topics, develop content ideas, and maintain publishing quality.',
  ],
  skills: [
    'SEO',
    'Content Writing',
    'Keyword Research',
    'Editorial Planning',
    'Digital Marketing',
  ],
},
  ];

  return (
    <section
      id="experience"
      className="py-24 w-full h-auto relative bg-gradient-to-b from-slate-900 via-slate-900/90 to-slate-950 border-y border-slate-800/80 shadow-2xl overflow-hidden"
    >
      {/* Subtle Background Glow Elements */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-emerald-500/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-72 h-72 bg-emerald-400/5 rounded-full blur-2xl pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="inline-block text-xs font-mono font-semibold tracking-wider text-emerald-400 uppercase bg-emerald-400/10 px-3.5 py-1.5 rounded-full border border-emerald-500/20">
            Career Journey
          </span>

          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight mt-4">
            Professional Experience
          </h2>

          <div className="w-16 h-1 bg-emerald-400 mx-auto mt-3 rounded-full mb-4" />

          <p className="text-gray-400 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
            From teaching computer science to developing financial applications
            and leading business operations, my experience brings together
            software engineering, project management, and team leadership.
          </p>
        </div>

        {/* Timeline Wrap Box with Glass Effect */}
        <div className="bg-slate-950/50 backdrop-blur-sm p-6 sm:p-10 rounded-3xl border border-slate-800/80 shadow-inner">
          <div className="relative border-l border-slate-800 ml-4 md:ml-28 space-y-12">
            {experiences.map((exp) => (
              <div key={exp.id} className="relative pl-8 md:pl-10 group">
                {/* Timeline Marker Dot */}
                {/* Timeline Marker */}
                <div
                  aria-hidden="true"
                  className="absolute -left-[17px] top-1.5 w-8 h-8 rounded-full
    bg-slate-900 border-2 border-slate-700
    group-hover:border-emerald-400
    flex items-center justify-center
    transition-all duration-300 shadow-md
    group-hover:shadow-emerald-500/20"
                >
                  {React.createElement(exp.icon || Briefcase, {
                    className:
                      "w-4 h-4 text-emerald-400 transition-colors duration-300",
                  })}
                </div>

                {/* Experience Card */}
                <div className="bg-slate-900/80 p-6 sm:p-8 rounded-2xl border border-slate-800 hover:border-emerald-500/50 transition-all duration-300 hover:shadow-xl hover:shadow-emerald-500/5">
                  {/* Card Header */}
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 mb-4">
                    <div>
                      <div className="flex flex-wrap items-center gap-2 mb-1">
                        <h3
                          className="text-xl font-bold text-white
      group-hover:text-emerald-300 transition-colors"
                        >
                          {exp.role}
                        </h3>

                        {exp.promoted && (
                          <span
                            className="inline-flex items-center gap-1
        text-[10px] font-semibold tracking-wide
        uppercase text-emerald-300
        bg-emerald-400/10 border border-emerald-400/20
        px-2.5 py-1 rounded-full"
                          >
                            ↑ Promoted
                          </span>
                        )}
                      </div>

                      <div className="text-emerald-400 font-medium text-sm sm:text-base">
                        {exp.company}
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-3 text-xs sm:text-sm text-gray-400 font-mono">
                      <span className="flex items-center gap-1.5 bg-slate-950 px-3 py-1.5 rounded-xl border border-slate-800">
                        <Calendar className="w-3.5 h-3.5 text-emerald-400" />
                        {exp.period}
                      </span>
                      <span className="flex items-center gap-1.5 bg-slate-950 px-3 py-1.5 rounded-xl border border-slate-800">
                        <MapPin className="w-3.5 h-3.5 text-emerald-400" />
                        {exp.location}
                      </span>
                    </div>
                  </div>

                  <p className="text-gray-300 text-sm sm:text-base mb-6 leading-relaxed">
                    {exp.description}
                  </p>

                  {/* Highlights Bullet List */}
                  <ul className="space-y-2.5 mb-6">
                    {exp.highlights.map((point, idx) => (
                      <li
                        key={idx}
                        className="flex items-start text-sm sm:text-base text-gray-400"
                      >
                        <ChevronRight className="w-4 h-4 text-emerald-400 shrink-0 mt-1 mr-2" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Tech Badges */}
                  <div className="flex flex-wrap gap-2 pt-4 border-t border-slate-800/80">
                    {exp.skills.map((skill, idx) => (
                      <span
                        key={idx}
                        className="bg-slate-950 text-emerald-300 text-xs px-3 py-1 rounded-lg border border-slate-800 font-mono"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
