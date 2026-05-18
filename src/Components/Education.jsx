import React from 'react';
import { GraduationCap, Award } from "lucide-react";

const EducationSection = () => {
  const educationData = [
    {
      id: 1,
      degree: "Bachelor of Computer Applications (BCA)",
      institution: "Savitribai Phule Pune University",
      year: "2024",
      grade: "7.61 CGPA",
      icon: <GraduationCap size={28} />,
    },
    {
      id: 2,
      degree: "Higher Secondary Certificate (HSC)",
      institution: "Arts Commerce and Science College, Sonai",
      year: "2021",
      grade: "65.60%",
      icon: <Award size={28} />,
    },
  ];

  return (
    <section id="education" className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Section */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent mb-4 inline-block">
            Education
          </h2>
          <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto text-lg">
            My academic background and qualifications.
          </p>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {educationData.map((edu) => (
            <div 
              key={edu.id} 
              className="bg-white dark:bg-slate-800 p-8 rounded-2xl shadow-sm border border-gray-100 dark:border-slate-700 flex flex-col sm:flex-row items-start gap-6 hover:shadow-2xl hover:-translate-y-2 transition-all duration-300"
            >
              {/* Icon Box */}
              <div className="w-14 h-14 flex items-center justify-center rounded-2xl bg-gradient-to-br from-purple-500 to-blue-500 text-white shadow-lg shadow-purple-500/20 shrink-0">
                {edu.icon}
              </div>

              {/* Content */}
              <div className="flex flex-col flex-grow">
                <span className="text-xs font-semibold px-3 py-1 rounded-full bg-purple-50 dark:bg-purple-900/30 text-purple-600 dark:text-purple-300 uppercase tracking-wider w-fit mb-3">
                  {edu.year}
                </span>

                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2 leading-tight">
                  {edu.degree}
                </h3>
                
                <p className="text-gray-600 dark:text-gray-400 text-sm mb-4">
                  {edu.institution}
                </p>

                {/* Grade Badge */}
                <span className="bg-green-50 dark:bg-green-900/30 text-green-600 dark:text-green-300 text-xs font-semibold px-3 py-1 rounded-lg w-fit">
                  Score: {edu.grade}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default EducationSection;