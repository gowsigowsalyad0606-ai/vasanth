import React from 'react';
import { Lightbulb, Users, Zap, BookOpen, GraduationCap, Award } from 'lucide-react';

const About = () => {
  const personalQualities = [
    { name: 'Creativity', icon: Lightbulb },
    { name: 'Team Work', icon: Users },
    { name: 'Self-Motivated', icon: Zap },
    { name: 'Quick Learning', icon: BookOpen }
  ];

  const education = [
    {
      degree: 'B.Sc. Visual Communication',
      institution: 'Periyar University',
      period: '2021-2024',
      icon: GraduationCap
    },
    {
      degree: 'C.Tech in 3D/VFX',
      institution: 'Image Creative Education',
      period: '2023-2024',
      icon: Award
    }
  ];

  return (
    <section id="about" className="py-20 px-6">
      <div className="container mx-auto max-w-6xl">
        <h2 className="section-title text-center mb-12">About Me</h2>
        
        <div className="grid md:grid-cols-2 gap-12">
          {/* Bio and Personal Qualities */}
          <div className="space-y-8">
            <div className="animate-fade-in">
              <p className="text-gray-300 text-lg leading-relaxed mb-6">
                Passionate Visual Communication graduate from Periyar University with 3D and Visual Effects specialization. 
                I bring fresh perspectives and creative solutions to every project, combining technical expertise with artistic vision.
              </p>
              <p className="text-gray-300 text-lg leading-relaxed">
                With expertise in graphic design, video editing, and 2D animation, I transform ideas into compelling visual narratives. 
                My approach combines technical proficiency with creative innovation.
              </p>
            </div>

            {/* Personal Qualities */}
            <div className="animate-slide-up">
              <h3 className="text-2xl font-semibold text-white mb-6">Personal Qualities</h3>
              <div className="grid grid-cols-2 gap-4">
                {personalQualities.map((quality, index) => {
                  const Icon = quality.icon;
                  return (
                    <div
                      key={quality.name}
                      className="bg-secondary/50 border border-accent/20 rounded-lg p-4 flex items-center gap-3 card-hover"
                    >
                      <div className="w-10 h-10 bg-accent/20 rounded-full flex items-center justify-center">
                        <Icon size={20} className="text-accent" />
                      </div>
                      <span className="text-gray-300 font-medium">{quality.name}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Education */}
          <div className="space-y-8">
            <div className="animate-slide-up">
              <h3 className="text-2xl font-semibold text-white mb-6">Education</h3>
              <div className="space-y-4">
                {education.map((edu, index) => {
                  const Icon = edu.icon;
                  return (
                    <div
                      key={index}
                      className="bg-secondary/50 border border-accent/20 rounded-lg p-6 card-hover"
                    >
                      <div className="flex items-start gap-4">
                        <div className="w-12 h-12 bg-accent/20 rounded-full flex items-center justify-center flex-shrink-0">
                          <Icon size={24} className="text-accent" />
                        </div>
                        <div>
                          <h4 className="text-xl font-semibold text-white mb-2">{edu.degree}</h4>
                          <p className="text-gray-400 mb-1">{edu.institution}</p>
                          <p className="text-accent text-sm font-medium">{edu.period}</p>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
