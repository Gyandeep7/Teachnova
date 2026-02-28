const About = () => {
  return (
    <div className="min-h-screen py-16 bg-white dark:bg-gray-900 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-bold text-center mb-12 text-gray-800 dark:text-white">
          About TechNova Solutions
        </h1>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-2xl font-semibold mb-6 text-indigo-600 dark:text-indigo-400">
              Our Story
            </h2>
            <p className="text-gray-600 dark:text-gray-300 mb-4">
              Founded in 2015, TechNova Solutions has been at the forefront of technological innovation,
              helping businesses transform their operations through cutting-edge software solutions.
            </p>
            <p className="text-gray-600 dark:text-gray-300 mb-4">
              Our team of passionate developers, designers, and strategists work together to create
              solutions that not only meet today&apos;s needs but anticipate tomorrow&apos;s challenges.
            </p>
            <p className="text-gray-600 dark:text-gray-300">
              We believe in the power of technology to solve complex problems and drive positive change 
              in the world.
            </p>
          </div>
          
          <div className="bg-gradient-to-br from-indigo-100 to-purple-100 dark:from-indigo-900 dark:to-purple-900 p-8 rounded-lg">
            <h3 className="text-xl font-semibold mb-4 text-indigo-800 dark:text-indigo-200">
              Our Mission
            </h3>
            <p className="text-gray-700 dark:text-gray-300 mb-4">
              To empower businesses with innovative software solutions that drive growth, efficiency, 
              and competitive advantage in the digital landscape.
            </p>
            <h3 className="text-xl font-semibold mb-4 text-indigo-800 dark:text-indigo-200">
              Our Vision
            </h3>
            <p className="text-gray-700 dark:text-gray-300">
              To be the leading provider of transformative technology solutions, recognized for our 
              commitment to excellence, innovation, and client success.
            </p>
          </div>
        </div>

        {/* Team Section */}
        <section className="mt-16">
          <h2 className="text-3xl font-bold text-center mb-12 text-gray-800 dark:text-white">
            Meet Our Team
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8" style={{perspective: '1000px'}}>
            <div className="text-center bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md dark:shadow-gray-900 transform hover:rotateY-12 hover:scale-105 transition-all duration-500" style={{transformStyle: 'preserve-3d'}}>
              <div className="w-24 h-24 bg-indigo-200 dark:bg-indigo-900 rounded-full flex items-center justify-center mx-auto mb-4 transform hover:rotate-12 transition-transform duration-300">
                <span className="text-2xl font-bold text-indigo-600 dark:text-indigo-400">JD</span>
              </div>
              <h3 className="text-xl font-semibold mb-2 transform hover:translate-z-10 transition-transform duration-300 text-gray-800 dark:text-white">John Doe</h3>
              <p className="text-gray-600 dark:text-gray-300 mb-2">CEO & Founder</p>
              <p className="text-sm text-gray-500 dark:text-gray-400">15+ years in software development</p>
            </div>
            <div className="text-center bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md dark:shadow-gray-900 transform hover:rotateY-12 hover:scale-105 transition-all duration-500" style={{transformStyle: 'preserve-3d'}}>
              <div className="w-24 h-24 bg-purple-200 dark:bg-purple-900 rounded-full flex items-center justify-center mx-auto mb-4 transform hover:rotate-12 transition-transform duration-300">
                <span className="text-2xl font-bold text-purple-600 dark:text-purple-400">JS</span>
              </div>
              <h3 className="text-xl font-semibold mb-2 transform hover:translate-z-10 transition-transform duration-300 text-gray-800 dark:text-white">Jane Smith</h3>
              <p className="text-gray-600 dark:text-gray-300 mb-2">CTO</p>
              <p className="text-sm text-gray-500 dark:text-gray-400">Expert in cloud architecture</p>
            </div>
            <div className="text-center bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md dark:shadow-gray-900 transform hover:rotateY-12 hover:scale-105 transition-all duration-500" style={{transformStyle: 'preserve-3d'}}>
              <div className="w-24 h-24 bg-green-200 dark:bg-green-900 rounded-full flex items-center justify-center mx-auto mb-4 transform hover:rotate-12 transition-transform duration-300">
                <span className="text-2xl font-bold text-green-600 dark:text-green-400">MJ</span>
              </div>
              <h3 className="text-xl font-semibold mb-2 transform hover:translate-z-10 transition-transform duration-300 text-gray-800 dark:text-white">Mike Johnson</h3>
              <p className="text-gray-600 dark:text-gray-300 mb-2">Lead Developer</p>
              <p className="text-sm text-gray-500 dark:text-gray-400">Full-stack development specialist</p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default About;