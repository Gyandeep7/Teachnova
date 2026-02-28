const Home = () => {
  const partners = [
    { name: "Microsoft", logo: "MS" },
    { name: "Google", logo: "GO" },
    { name: "Amazon", logo: "AM" },
    { name: "Apple", logo: "AP" },
    { name: "Meta", logo: "ME" },
    { name: "Tesla", logo: "TE" },
    { name: "Netflix", logo: "NE" },
    { name: "Spotify", logo: "SP" },
  ];

  const services = [
    {
      title: "Mobile Applications",
      description: "Native and cross-platform mobile apps that deliver exceptional user experiences",
      icon: "📱"
    },
    {
      title: "Web Design & Development",
      description: "Modern, responsive websites and web applications built with cutting-edge technologies",
      icon: "💻"
    },
    {
      title: "Brand Identity",
      description: "Comprehensive branding solutions that establish your unique market presence",
      icon: "🎨"
    },
    {
      title: "AI Integrations",
      description: "Intelligent solutions powered by artificial intelligence and machine learning",
      icon: "🤖"
    }
  ];

  const technologies = {
    frontend: [
      { name: "React", image: "https://zynlogic.com/techstack/reactjs.jpg" },
      { name: "Next.js", image: "https://zynlogic.com/techstack/next.jpg" },
      { name: "TypeScript", image: "https://zynlogic.com/techstack/type.jpg" },
      { name: "Tailwind CSS", image: "https://zynlogic.com/techstack/tailwind.jpg" },
      { name: "Shadcn UI", image: "https://zynlogic.com/techstack/prisma.jpg" },
      { name: "Framer Motion", image: "https://zynlogic.com/techstack/framer.jpg" },
      { name: "Swift UI", image: "https://zynlogic.com/techstack/swiftui.jpg" },
      { name: "Vite", image: "https://zynlogic.com/techstack/vite.jpg" },
      { name: "Vue.js", image: "https://zynlogic.com/techstack/vue.jpg" },
      { name: "Flutter", image: "https://zynlogic.com/techstack/flutter.jpg" }
    ],
    backend: [
      { name: "Node.js", image: "https://zynlogic.com/techstack/nodejs.jpg" },
      { name: "Python", image: "https://zynlogic.com/techstack/python.jpg" },
      { name: "PostgreSQL", image: "https://zynlogic.com/techstack/postgres.jpg" },
      { name: "MongoDB", image: "https://zynlogic.com/techstack/mongodb.jpg" },
      { name: "Redis", image: "https://zynlogic.com/techstack/redis.jpg" },
      { name: "Docker", image: "https://zynlogic.com/techstack/docker.jpg" }
    ],
    design: [
      { name: "Figma", image: "https://zynlogic.com/techstack/figma.jpg" },
      { name: "Adobe XD", image: "https://zynlogic.com/techstack/xd.jpg" },
      { name: "Sketch", image: "https://zynlogic.com/techstack/sketch.jpg" },
      { name: "Photoshop", image: "https://zynlogic.com/techstack/ps.jpg" }
    ]
  };

  const industries = [
    {
      name: "E-commerce",
      description: "Online shopping platforms and marketplaces that connect buyers and sellers.",
      icon: "🛒"
    },
    {
      name: "Healthcare",
      description: "Digital solutions for hospitals, clinics, and healthcare providers.",
      icon: "🏥"
    },
    {
      name: "Finance",
      description: "Banking, investment, and financial technology applications.",
      icon: "💰"
    },
    {
      name: "Education",
      description: "Learning platforms, educational tools, and knowledge sharing systems.",
      icon: "🎓"
    },
    {
      name: "Gaming",
      description: "Interactive entertainment, gaming platforms, and immersive experiences.",
      icon: "🎮"
    },
    {
      name: "Food & Beverage",
      description: "Restaurant management, food delivery, and culinary experiences.",
      icon: "🍽️"
    }
  ];

  const testimonials = [
    {
      name: "Irshad Khan",
      role: "@irshadk",
      image: "https://zynlogic.com/irshad.jpg",
      content: "Zynlogic transformed our outdated website into a stunning, high-performance platform. Our engagement rates skyrocketed, and the site finally reflects our brand's true potential. They nailed every detail — highly recommend!"
    },
    {
      name: "David Park",
      role: "@davidtech",
      image: "https://zynlogic.com/david.jpg",
      content: "Zynlogic completely transformed our online presence. The new website is fast, mobile-friendly, and exactly what we envisioned. Their team was responsive and delivered on time. Highly recommended!"
    },
    {
      name: "Neha",
      role: "@nehaS",
      image: "https://zynlogic.com/neha.jpg",
      content: "The app Zynlogic built for us has been a game-changer. It's clean, intuitive, and bug-free. Their team went above and beyond during testing and iterations. Great experience overall."
    },
    {
      name: "Sofia Rodriguez",
      role: "@sofiaml",
      image: "https://zynlogic.com/Sofia%20Rodriguez.jpg",
      content: "Finally, an AI tool that actually understands context! The accuracy in natural language processing is impressive."
    },
    {
      name: "Sameer Kulkarni",
      role: "@kulkarni",
      image: "https://zynlogic.com/Sameer%20Kulkarni.jpg",
      content: "We needed complex API integration with some AI features like chatbot support and Zynlogic delivered it seamlessly. Their tech knowledge is solid and they handled everything with clarity and confidence."
    },
    {
      name: "Priya Deshmukh",
      role: "@pDeshmukh",
      image: "https://zynlogic.com/priya.jpg",
      content: "We saw a 70% increase in leads after Zynlogic took over our digital marketing. Their team's strategy, ad creatives, and analytics work was very impressive. Value for money."
    }
  ];

  const faqs = [
    {
      question: "How long does it take to develop a website or mobile app?",
      answer: "Development timelines vary based on project complexity, but typically range from 4-12 weeks for web applications and 8-16 weeks for mobile apps. We'll provide a detailed timeline during our initial consultation."
    },
    {
      question: "What payment methods does Zynlogic Technologies accept?",
      answer: "We accept various payment methods including bank transfers, credit cards, and popular digital payment platforms. Payment terms are discussed and agreed upon during project scoping."
    },
    {
      question: "Can I expedite the delivery of my digital project?",
      answer: "Yes, we offer expedited development options for urgent projects. Additional resources can be allocated to meet tighter deadlines, though this may affect the overall project cost."
    },
    {
      question: "Do you provide localized or region-specific support?",
      answer: "Absolutely! We have experience working with clients globally and can provide region-specific support, including localization, compliance with local regulations, and timezone-friendly communication."
    },
    {
      question: "How can I monitor the progress of my project?",
      answer: "We provide regular progress updates through various channels including project management tools, weekly status reports, and direct communication with your dedicated project manager."
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800 transition-colors duration-300">
      {/* Hero Section with 3D Effects */}
      <section className="bg-gradient-to-r from-indigo-600 to-purple-700 dark:from-indigo-800 dark:to-purple-800 text-white py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-indigo-600/20 to-purple-700/20 animate-pulse"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <h1 className="text-5xl font-bold mb-6 transform hover:scale-105 transition-transform duration-500">
            Transforming Ideas into Powerful<br />Websites, Apps, Platforms &amp; Solutions
          </h1>
          <p className="text-xl mb-8 max-w-2xl mx-auto transform hover:translate-y-[-5px] transition-transform duration-300">
            Custom code, crafted with care, designed for your growth. We Follow Industry Standards.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <a href="tel:7675953062" className="bg-white text-indigo-600 px-8 py-3 rounded-full font-semibold hover:bg-gray-100 hover:scale-110 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1">
              Jump on a call
            </a>
            <button className="border-2 border-white text-white px-8 py-3 rounded-full font-semibold hover:bg-white hover:text-indigo-600 hover:scale-110 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1">
              Sign up here
            </button>
          </div>
        </div>
        {/* Floating 3D Elements */}
        <div className="absolute top-10 left-10 w-20 h-20 bg-white/10 rounded-full animate-bounce" style={{animationDelay: '0s'}}></div>
        <div className="absolute top-20 right-20 w-16 h-16 bg-white/10 rounded-full animate-bounce" style={{animationDelay: '1s'}}></div>
        <div className="absolute bottom-20 left-20 w-12 h-12 bg-white/10 rounded-full animate-bounce" style={{animationDelay: '2s'}}></div>
      </section>

      {/* Features Section with 3D Cards */}
      <section className="py-16 bg-white dark:bg-gray-800 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center mb-12 text-gray-800 dark:text-white transform hover:scale-105 transition-transform duration-300">
            Why Choose Us?
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8" style={{perspective: '1000px'}}>
            <div className="text-center p-6 bg-gray-50 dark:bg-gray-700 rounded-lg transform hover:rotateY-12 hover:scale-105 transition-all duration-500 shadow-lg hover:shadow-2xl dark:shadow-gray-900" style={{transformStyle: 'preserve-3d'}}>
              <div className="w-16 h-16 bg-indigo-100 dark:bg-indigo-900 rounded-full flex items-center justify-center mx-auto mb-4 transform hover:rotate-12 transition-transform duration-300">
                <svg className="w-8 h-8 text-indigo-600 dark:text-indigo-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold mb-2 text-gray-800 dark:text-white transform hover:translate-z-10 transition-transform duration-300">Fast & Efficient</h3>
              <p className="text-gray-600 dark:text-gray-300">We deliver high-quality solutions quickly and efficiently.</p>
            </div>
            <div className="text-center p-6 bg-gray-50 dark:bg-gray-700 rounded-lg transform hover:rotateY-12 hover:scale-105 transition-all duration-500 shadow-lg hover:shadow-2xl dark:shadow-gray-900" style={{transformStyle: 'preserve-3d'}}>
              <div className="w-16 h-16 bg-indigo-100 dark:bg-indigo-900 rounded-full flex items-center justify-center mx-auto mb-4 transform hover:rotate-12 transition-transform duration-300">
                <svg className="w-8 h-8 text-indigo-600 dark:text-indigo-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold mb-2 text-gray-800 dark:text-white transform hover:translate-z-10 transition-transform duration-300">Reliable</h3>
              <p className="text-gray-600 dark:text-gray-300">Our solutions are built to last and perform consistently.</p>
            </div>
            <div className="text-center p-6 bg-gray-50 dark:bg-gray-700 rounded-lg transform hover:rotateY-12 hover:scale-105 transition-all duration-500 shadow-lg hover:shadow-2xl dark:shadow-gray-900" style={{transformStyle: 'preserve-3d'}}>
              <div className="w-16 h-16 bg-indigo-100 dark:bg-indigo-900 rounded-full flex items-center justify-center mx-auto mb-4 transform hover:rotate-12 transition-transform duration-300">
                <svg className="w-8 h-8 text-indigo-600 dark:text-indigo-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold mb-2 text-gray-800 dark:text-white transform hover:translate-z-10 transition-transform duration-300">Expert Team</h3>
              <p className="text-gray-600 dark:text-gray-300">Our experienced professionals ensure top-notch results.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Trusted Partners Section with Sliding Effect */}
      <section className="py-16 bg-gradient-to-r from-gray-50 to-gray-100 dark:from-gray-800 dark:to-gray-700 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center mb-12 text-gray-800 dark:text-white transform hover:scale-105 transition-transform duration-300">
            Trusted Partners
          </h2>
          <div className="relative overflow-hidden">
            <div className="flex animate-slide">
              {/* First set of partners */}
              {partners.map((partner, index) => (
                <div key={index} className="flex-shrink-0 w-48 mx-4 transform hover:scale-110 transition-all duration-300">
                  <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-lg hover:shadow-xl dark:shadow-gray-900 text-center h-32 flex flex-col justify-center items-center transform hover:rotate-3 transition-transform duration-300" style={{transformStyle: 'preserve-3d'}}>
                    <div className="w-16 h-16 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-full flex items-center justify-center mb-3 text-white font-bold text-lg transform hover:rotateY-180 transition-transform duration-500" style={{transformStyle: 'preserve-3d'}}>
                      {partner.logo}
                    </div>
                    <h3 className="font-semibold text-gray-800 dark:text-white">{partner.name}</h3>
                  </div>
                </div>
              ))}
              {/* Duplicate set for seamless loop */}
              {partners.map((partner, index) => (
                <div key={`duplicate-${index}`} className="flex-shrink-0 w-48 mx-4 transform hover:scale-110 transition-all duration-300">
                  <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-lg hover:shadow-xl dark:shadow-gray-900 text-center h-32 flex flex-col justify-center items-center transform hover:rotate-3 transition-transform duration-300" style={{transformStyle: 'preserve-3d'}}>
                    <div className="w-16 h-16 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-full flex items-center justify-center mb-3 text-white font-bold text-lg transform hover:rotateY-180 transition-transform duration-500" style={{transformStyle: 'preserve-3d'}}>
                      {partner.logo}
                    </div>
                    <h3 className="font-semibold text-gray-800 dark:text-white">{partner.name}</h3>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-16 bg-white dark:bg-gray-800 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center mb-12 text-gray-800 dark:text-white transform hover:scale-105 transition-transform duration-300">
            Services
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {services.map((service, index) => (
              <div key={index} className="text-center p-6 bg-gray-50 dark:bg-gray-700 rounded-lg transform hover:scale-105 hover:rotate-2 transition-all duration-500 shadow-lg hover:shadow-2xl dark:shadow-gray-900" style={{transformStyle: 'preserve-3d'}}>
                <div className="text-6xl mb-4 transform hover:scale-110 transition-transform duration-300">{service.icon}</div>
                <h3 className="text-xl font-semibold mb-3 text-gray-800 dark:text-white transform hover:translate-z-5 transition-transform duration-300">{service.title}</h3>
                <p className="text-gray-600 dark:text-gray-300 transform hover:translate-z-5 transition-transform duration-300">{service.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Technology Stack Section */}
      <section className="py-16 bg-gradient-to-r from-gray-50 to-gray-100 dark:from-gray-800 dark:to-gray-700 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center mb-12 text-gray-800 dark:text-white transform hover:scale-105 transition-transform duration-300">
            Our Technology Stack
          </h2>
          <p className="text-center text-lg mb-12 text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            We leverage cutting-edge technologies to deliver exceptional digital experiences that are both beautiful and functional.
          </p>

          {/* Frontend Technologies */}
          <div className="mb-12">
            <h3 className="text-2xl font-semibold mb-6 text-gray-800 dark:text-white text-center">Frontend Technologies</h3>
            <p className="text-center text-gray-600 dark:text-gray-300 mb-8">Our frontend stack focuses on performance, aesthetics and user experience</p>
            <div className="grid grid-cols-2 md:grid-cols-5 gap-6">
              {technologies.frontend.map((tech, index) => (
                <div key={index} className="text-center p-4 bg-white dark:bg-gray-800 rounded-lg shadow-lg hover:shadow-xl dark:shadow-gray-900 transform hover:scale-105 transition-all duration-300">
                  <img src={tech.image} alt={tech.name} className="w-16 h-16 mx-auto mb-3 rounded" />
                  <h4 className="font-semibold text-gray-800 dark:text-white">{tech.name}</h4>
                </div>
              ))}
            </div>
          </div>

          {/* Backend Technologies */}
          <div className="mb-12">
            <h3 className="text-2xl font-semibold mb-6 text-gray-800 dark:text-white text-center">Backend Technologies</h3>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
              {technologies.backend.map((tech, index) => (
                <div key={index} className="text-center p-4 bg-white dark:bg-gray-800 rounded-lg shadow-lg hover:shadow-xl dark:shadow-gray-900 transform hover:scale-105 transition-all duration-300">
                  <img src={tech.image} alt={tech.name} className="w-16 h-16 mx-auto mb-3 rounded" />
                  <h4 className="font-semibold text-gray-800 dark:text-white">{tech.name}</h4>
                </div>
              ))}
            </div>
          </div>

          {/* Design Technologies */}
          <div>
            <h3 className="text-2xl font-semibold mb-6 text-gray-800 dark:text-white text-center">Design Technologies</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {technologies.design.map((tech, index) => (
                <div key={index} className="text-center p-4 bg-white dark:bg-gray-800 rounded-lg shadow-lg hover:shadow-xl dark:shadow-gray-900 transform hover:scale-105 transition-all duration-300">
                  <img src={tech.image} alt={tech.name} className="w-16 h-16 mx-auto mb-3 rounded" />
                  <h4 className="font-semibold text-gray-800 dark:text-white">{tech.name}</h4>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Industry Expertise Section */}
      <section className="py-16 bg-white dark:bg-gray-800 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center mb-12 text-gray-800 dark:text-white transform hover:scale-105 transition-transform duration-300">
            Industry Expertise
          </h2>
          <p className="text-center text-lg mb-12 text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            We specialize in creating tailored digital solutions for various industries
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {industries.map((industry, index) => (
              <div key={index} className="p-6 bg-gray-50 dark:bg-gray-700 rounded-lg transform hover:scale-105 hover:rotate-1 transition-all duration-500 shadow-lg hover:shadow-2xl dark:shadow-gray-900" style={{transformStyle: 'preserve-3d'}}>
                <div className="text-4xl mb-4">{industry.icon}</div>
                <h3 className="text-xl font-semibold mb-3 text-gray-800 dark:text-white transform hover:translate-z-5 transition-transform duration-300">{industry.name}</h3>
                <p className="text-gray-600 dark:text-gray-300 mb-4 transform hover:translate-z-5 transition-transform duration-300">{industry.description}</p>
                <button className="text-indigo-600 dark:text-indigo-400 font-semibold hover:text-indigo-800 dark:hover:text-indigo-300 transform hover:translate-z-5 transition-transform duration-300">
                  Learn More →
                </button>
              </div>
            ))}
          </div>
          <div className="text-center mt-8">
            <button className="bg-indigo-600 text-white px-8 py-3 rounded-full font-semibold hover:bg-indigo-700 hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-xl">
              View All Industries
            </button>
          </div>
        </div>
      </section>

      {/* Projects Delivered Section */}
      <section className="py-16 bg-gradient-to-r from-indigo-600 to-purple-700 dark:from-indigo-800 dark:to-purple-800 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-12 transform hover:scale-105 transition-transform duration-300">
            Projects Delivered
          </h2>
          <p className="text-lg mb-12 max-w-3xl mx-auto">
            Our journey is defined by the impact we&apos;ve created. With a growing portfolio of projects delivered across industries, Zynlogic has enabled teams to move faster, build smarter, and solve real-world challenges.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-8 bg-white/10 backdrop-blur-sm rounded-lg transform hover:scale-105 transition-all duration-300">
              <div className="text-4xl font-bold mb-2">10+</div>
              <div className="text-xl">Countries</div>
            </div>
            <div className="p-8 bg-white/10 backdrop-blur-sm rounded-lg transform hover:scale-105 transition-all duration-300">
              <div className="text-4xl font-bold mb-2">800+</div>
              <div className="text-xl">Clients</div>
            </div>
            <div className="p-8 bg-white/10 backdrop-blur-sm rounded-lg transform hover:scale-105 transition-all duration-300">
              <div className="text-4xl font-bold mb-2">1200+</div>
              <div className="text-xl">Projects Delivered</div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-16 bg-gray-50 dark:bg-gray-800 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center mb-12 text-gray-800 dark:text-white transform hover:scale-105 transition-transform duration-300">
            Trusted by 10+ countries
          </h2>
          <p className="text-center text-lg mb-12 text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Hundreds of organizations have entrusted Zynlogic to successfully execute and deliver their critical projects.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="p-6 bg-white dark:bg-gray-700 rounded-lg shadow-lg hover:shadow-xl dark:shadow-gray-900 transform hover:scale-105 transition-all duration-500" style={{transformStyle: 'preserve-3d'}}>
                <div className="flex items-center mb-4">
                  <img src={testimonial.image} alt={testimonial.name} className="w-12 h-12 rounded-full mr-4" />
                  <div>
                    <h4 className="font-semibold text-gray-800 dark:text-white">{testimonial.name}</h4>
                    <p className="text-gray-600 dark:text-gray-300 text-sm">{testimonial.role}</p>
                  </div>
                </div>
                <p className="text-gray-600 dark:text-gray-300 italic transform hover:translate-z-5 transition-transform duration-300">&ldquo;{testimonial.content}&rdquo;</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 bg-white dark:bg-gray-800 transition-colors duration-300">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center mb-12 text-gray-800 dark:text-white transform hover:scale-105 transition-transform duration-300">
            Frequently Asked Questions
          </h2>
          <p className="text-center text-gray-600 dark:text-gray-300 mb-8">
            Can&apos;t find what you&apos;re looking for? Contact our customer support team.
          </p>
          <div className="space-y-6">
            {faqs.map((faq, index) => (
              <div key={index} className="bg-gray-50 dark:bg-gray-700 rounded-lg p-6 transform hover:scale-102 transition-all duration-300">
                <h3 className="text-lg font-semibold mb-3 text-gray-800 dark:text-white flex items-center">
                  <span className="text-2xl mr-3">❓</span>
                  {faq.question}
                </h3>
                <p className="text-gray-600 dark:text-gray-300 pl-9">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-indigo-600 to-purple-700 dark:from-indigo-800 dark:to-purple-800 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-6 transform hover:scale-105 transition-transform duration-300">
            Ready to elevate your digital presence?
          </h2>
          <p className="text-lg mb-8">
            Let&apos;s collaborate to create exceptional digital experiences that stand out.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <button className="bg-white text-indigo-600 px-8 py-3 rounded-full font-semibold hover:bg-gray-100 hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-xl">
              Book a Call
            </button>
            <button className="border-2 border-white text-white px-8 py-3 rounded-full font-semibold hover:bg-white hover:text-indigo-600 hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-xl">
              Explore Our Work
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;