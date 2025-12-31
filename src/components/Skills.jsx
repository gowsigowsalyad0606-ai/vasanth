import React, { useEffect, useRef } from 'react';
import { Palette, Video, Film, Box } from 'lucide-react';

const Skills = () => {
  const skillRefs = useRef([]);

  const skills = [
    { name: 'Photoshop', level: 90, category: 'Design', icon: Palette },
    { name: 'Illustrator', level: 85, category: 'Design', icon: Palette },
    { name: 'Adobe Animate', level: 80, category: 'Animation', icon: Film },
    { name: 'Premiere Pro', level: 85, category: 'Video', icon: Video },
    { name: 'After Effects', level: 80, category: 'Video', icon: Video },
    { name: 'Blender', level: 75, category: '3D', icon: Box }
  ];

  const categories = ['Design', 'Animation', 'Video', '3D'];

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            const skillLevel = entry.target.getAttribute('data-skill');
            setTimeout(() => {
              entry.target.style.width = skillLevel + '%';
            }, 200);
          }
        });
      },
      { threshold: 0.1 }
    );

    skillRefs.current.forEach(ref => {
      if (ref) {
        ref.style.width = '0%';
        observer.observe(ref);
      }
    });

    return () => observer.disconnect();
  }, []);

  const getCategoryColor = (category) => {
    const colors = {
      Design: 'bg-blue-500',
      Animation: 'bg-purple-500',
      Video: 'bg-red-500',
      '3D': 'bg-green-500'
    };
    return colors[category] || 'bg-gray-500';
  };

  return (
    <section id="skills" className="py-20 px-6 bg-secondary/30">
      <div className="container mx-auto max-w-6xl">
        <h2 className="section-title text-center mb-12">Professional Skills</h2>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skills.map((skill, index) => {
            const Icon = skill.icon;
            return (
              <div
                key={skill.name}
                className="bg-primary border border-accent/20 rounded-lg p-6 card-hover animate-fade-in"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-accent/20 rounded-lg flex items-center justify-center">
                      <Icon size={20} className="text-accent" />
                    </div>
                    <div>
                      <h3 className="text-white font-semibold">{skill.name}</h3>
                      <span className={`inline-block px-2 py-1 rounded-full text-xs font-medium text-white ${getCategoryColor(skill.category)}`}>
                        {skill.category}
                      </span>
                    </div>
                  </div>
                  <span className="text-accent font-bold">{skill.level}%</span>
                </div>
                
                <div className="relative">
                  <div className="w-full bg-tertiary rounded-full h-3 overflow-hidden">
                    <div
                      ref={el => skillRefs.current[index] = el}
                      className="h-full bg-gradient-to-r from-accent to-accent-dark rounded-full transition-all duration-1000 ease-out"
                      data-skill={skill.level}
                    ></div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Skills Summary */}
        <div className="mt-16 text-center">
          <div className="inline-flex flex-wrap gap-4 justify-center">
            {categories.map((category, index) => (
              <div
                key={category}
                className="bg-primary border border-accent/20 rounded-lg px-6 py-3 card-hover"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <span className="text-accent font-medium">{category}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
