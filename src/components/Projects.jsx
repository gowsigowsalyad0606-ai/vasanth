import React from 'react';
import { ExternalLink, Tag } from 'lucide-react';

const Projects = () => {
  const projects = [
    {
      id: 1,
      title: 'Business Card Design',
      description: 'Professional and modern business card designs with clean typography and brand consistency.',
      image: 'https://picsum.photos/seed/businesscard/400/300.jpg',
      tags: ['Graphic Design', 'Print Design'],
      tools: ['Photoshop', 'Illustrator']
    },
    {
      id: 2,
      title: '2D Illustrations',
      description: 'Vibrant and engaging 2D illustrations for digital campaigns and creative projects.',
      image: 'https://picsum.photos/seed/illustrations/400/500.jpg',
      tags: ['Illustration', 'Digital Art'],
      tools: ['Illustrator', 'Photoshop']
    },
    {
      id: 3,
      title: 'Poster Work',
      description: 'Eye-catching poster designs combining typography and visual elements for maximum impact.',
      image: 'https://picsum.photos/seed/poster/400/350.jpg',
      tags: ['Graphic Design', 'Typography'],
      tools: ['Photoshop', 'Illustrator']
    },
    {
      id: 4,
      title: 'Logo Design',
      description: 'Unique and memorable logo designs that capture brand essence and identity.',
      image: 'https://picsum.photos/seed/logo/400/400.jpg',
      tags: ['Branding', 'Logo Design'],
      tools: ['Illustrator']
    },
    {
      id: 5,
      title: 'Motion Graphics Showreel',
      description: 'Dynamic motion graphics and animations showcasing visual storytelling skills.',
      image: 'https://picsum.photos/seed/motion/400/450.jpg',
      tags: ['Animation', 'Motion Graphics'],
      tools: ['After Effects', 'Premiere Pro']
    },
    {
      id: 6,
      title: 'Social Media Graphics',
      description: 'Engaging social media visuals optimized for various platforms and audiences.',
      image: 'https://picsum.photos/seed/social/400/380.jpg',
      tags: ['Social Media', 'Digital Design'],
      tools: ['Photoshop', 'Illustrator']
    }
  ];

  const behanceUrl = 'https://www.behance.net/vasanthakumarvijay';

  return (
    <section id="projects" className="py-20 px-6">
      <div className="container mx-auto max-w-6xl">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="section-title mb-4">
            My <span className="gradient-text">Work</span>
          </h2>
          <p className="text-gray-300 text-lg max-w-3xl mx-auto mb-12">
            Explore my portfolio of graphic design, illustrations, and visual content. 
            Each project represents my passion for creating compelling visual narratives.
          </p>
          
          {/* Behance CTA Card */}
          <div className="bg-primary border border-accent/20 rounded-xl p-8 max-w-4xl mx-auto card-hover">
            <div className="flex flex-col md:flex-row items-center justify-between gap-6">
              <div className="text-center md:text-left">
                <h3 className="text-2xl font-bold text-white mb-2">
                  Full Portfolio on Behance
                </h3>
                <p className="text-gray-400 mb-4">
                  View all my design projects, case studies, and creative work on my Behance profile
                </p>
              </div>
              <a
                href={behanceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary flex items-center gap-2 whitespace-nowrap"
              >
                <ExternalLink size={18} />
                Visit Behance Profile
              </a>
            </div>
          </div>
        </div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div
              key={project.id}
              className="group relative bg-primary border border-accent/20 rounded-xl overflow-hidden card-hover animate-fade-in"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              {/* Project Image */}
              <div className="aspect-[4/3] overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                
                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="absolute bottom-0 left-0 right-0 p-6">
                    {/* Tag */}
                    <div className="mb-3">
                      <span className="inline-block bg-accent text-primary px-3 py-1 rounded-full text-sm font-medium">
                        {project.tags[0]}
                      </span>
                    </div>
                    
                    {/* Title */}
                    <h3 className="text-xl font-bold text-white mb-2">{project.title}</h3>
                    
                    {/* Description */}
                    <p className="text-gray-300 text-sm mb-4 line-clamp-2">{project.description}</p>
                    
                    {/* Tools */}
                    <div className="flex flex-wrap gap-2 mb-4">
                      {project.tools.map((tool) => (
                        <span
                          key={tool}
                          className="text-xs bg-secondary/50 text-gray-300 px-2 py-1 rounded"
                        >
                          {tool}
                        </span>
                      ))}
                    </div>
                    
                    {/* View Button */}
                    <a
                      href={behanceUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-accent hover:text-accent-dark font-medium text-sm transition-colors"
                    >
                      <ExternalLink size={16} />
                      View on Behance
                    </a>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
