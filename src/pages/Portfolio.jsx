const Portfolio = () => {
  const projects = [
    {
      title: "E-Commerce Platform",
      description: "A modern e-commerce solution with advanced features and seamless user experience.",
      technologies: ["React", "Node.js", "MongoDB", "Stripe"],
      image: "https://via.placeholder.com/400x250/4F46E5/FFFFFF?text=E-Commerce",
    },
    {
      title: "Healthcare Management System",
      description: "Comprehensive healthcare management platform for clinics and hospitals.",
      technologies: ["Angular", "Python", "PostgreSQL", "Docker"],
      image: "https://via.placeholder.com/400x250/059669/FFFFFF?text=Healthcare",
    },
    {
      title: "Financial Dashboard",
      description: "Real-time financial analytics dashboard for investment firms.",
      technologies: ["Vue.js", "Express", "Redis", "Chart.js"],
      image: "https://via.placeholder.com/400x250/DC2626/FFFFFF?text=Finance",
    },
    {
      title: "Social Media Analytics",
      description: "Advanced analytics platform for social media marketing campaigns.",
      technologies: ["React", "GraphQL", "AWS", "D3.js"],
      image: "https://via.placeholder.com/400x250/7C3AED/FFFFFF?text=Social+Media",
    },
    {
      title: "IoT Monitoring System",
      description: "Real-time monitoring and control system for IoT devices.",
      technologies: ["React Native", "MQTT", "InfluxDB", "Kubernetes"],
      image: "https://via.placeholder.com/400x250/EA580C/FFFFFF?text=IoT",
    },
    {
      title: "Learning Management System",
      description: "Comprehensive LMS for online education and corporate training.",
      technologies: ["Next.js", "Prisma", "MySQL", "Stripe"],
      image: "https://via.placeholder.com/400x250/0891B2/FFFFFF?text=LMS",
    },
  ];

  return (
    <div className="min-h-screen py-16 bg-white dark:bg-gray-900 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-bold text-center mb-12 text-gray-800 dark:text-white">
          Our Portfolio
        </h1>
        <p className="text-xl text-center mb-16 text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
          Explore some of our recent projects that showcase our expertise and commitment to excellence.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8" style={{perspective: '1000px'}}>
          {projects.map((project, index) => (
            <div key={index} className="bg-white dark:bg-gray-800 rounded-lg shadow-lg overflow-hidden hover:shadow-2xl dark:shadow-gray-900 transition-all duration-500 transform hover:rotateY-12 hover:scale-105" style={{transformStyle: 'preserve-3d'}}>
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-48 object-cover transform hover:scale-110 transition-transform duration-500"
              />
              <div className="p-6 transform hover:translate-z-10 transition-transform duration-300">
                <h3 className="text-xl font-semibold mb-2 text-gray-800 dark:text-white transform hover:translate-z-5 transition-transform duration-300">
                  {project.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-300 mb-4 transform hover:translate-z-5 transition-transform duration-300">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech, techIndex) => (
                    <span
                      key={techIndex}
                      className="bg-indigo-100 dark:bg-indigo-900 text-indigo-800 dark:text-indigo-200 px-2 py-1 rounded-full text-sm transform hover:scale-110 transition-transform duration-200"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Stats Section */}
        <div className="mt-16 bg-gradient-to-r from-indigo-600 to-purple-700 text-white rounded-lg p-8">
          <h2 className="text-3xl font-bold text-center mb-8">
            Our Achievements
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold mb-2">150+</div>
              <div className="text-indigo-200">Projects Completed</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">98%</div>
              <div className="text-indigo-200">Client Satisfaction</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">50+</div>
              <div className="text-indigo-200">Team Members</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">5</div>
              <div className="text-indigo-200">Years Experience</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Portfolio;