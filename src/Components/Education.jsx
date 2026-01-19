import React from 'react';

// Simple SVG Icons components to avoid external dependencies
const GraduationCapIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 10v6M2 10l10-5 10 5-10 5z"/>
    <path d="M6 12v5c3 3 9 3 12 0v-5"/>
  </svg>
);

const AwardIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="8" r="7"/>
    <polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88"/>
  </svg>
);

const EducationSection = () => {
  const educationData = [
    {
      id: 1,
      degree: "Bachelor of Computer Applications (BCA)",
      institution: "Savitribai Phule Pune University",
      year: "2024",
      grade: "7.61 CGPA",
      icon: <GraduationCapIcon />,
    },
    {
      id: 2,
      degree: "Higher Secondary Certificate (HSC)",
      institution: "Arts Commerce and Science College, Sonai",
      year: "2021",
      grade: "65.60%",
      icon: <AwardIcon />,
    },
  ];

  return (
    <section id="education" className="h-screen bg-gray-100 pt-30 py-12 px-4 flex flex-col items-center">
      
      {/* Header Section */}
      <div className="text-center mb-10">
        <h2 className="text-2xl font-bold text-purple-600 mb-2">Education</h2>
        <p className="text-gray-500">My academic background and qualifications.</p>
      </div>

      {/* Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full max-w-4xl">
        {educationData.map((edu) => (
          <div 
            key={edu.id} 
            className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-start gap-4 hover:shadow-md transition-shadow duration-300"
          >
            {/* Icon Box */}
            <div className="bg-purple-600 text-white p-3 rounded-xl shrink-0">
              {edu.icon}
            </div>

            {/* Content */}
            <div className="flex flex-col gap-2">
              <h3 className="font-bold text-gray-800 text-lg leading-tight">
                {edu.degree}
              </h3>
              <p className="text-gray-500 text-sm">
                {edu.institution}
              </p>

              {/* Badges */}
              <div className="flex gap-3 mt-1">
                <span className="bg-purple-100 text-purple-700 text-xs font-semibold px-3 py-1 rounded-lg">
                  {edu.year}
                </span>
                <span className="bg-green-50 text-green-600 text-xs font-semibold px-3 py-1 rounded-lg">
                  {edu.grade}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default EducationSection;