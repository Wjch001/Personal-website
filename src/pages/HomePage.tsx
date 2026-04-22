import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const HomePage = () => {
  const heroContent = [
    {
      title: "你好，我是 Jc Wang",
      subtitle: "全栈开发者 & UI/UX 设计师",
      description: "我专注于创建美观、高效且用户友好的Web应用。拥有丰富的前端和后端开发经验。",
      buttons: [
        { text: "查看我的作品", link: "/about", variant: "primary" },
        { text: "联系我", link: "/contact", variant: "secondary" },
      ],
    },
  ];

  const features = [
    {
      icon: "💻",
      title: "前端开发",
      description: "React, Vue, TypeScript, 响应式设计",
    },
    {
      icon: "🔧",
      title: "后端开发",
      description: "Node.js, Python, 数据库设计与优化",
    },
    {
      icon: "🎨",
      title: "UI/UX 设计",
      description: "用户研究, 原型设计, 交互设计",
    },
    {
      icon: "☁️",
      title: "云服务",
      description: "AWS, Docker, CI/CD 部署",
    },
  ];

  const recentProjects = [
    {
      title: "电商平台",
      description: "基于React和Node.js的全栈电商解决方案",
      technologies: ["React", "Node.js", "MongoDB"],
    },
    {
      title: "任务管理应用",
      description: "团队协作和项目管理工具",
      technologies: ["Vue.js", "Express", "PostgreSQL"],
    },
    {
      title: "数据可视化平台",
      description: "实时数据监控和分析系统",
      technologies: ["D3.js", "Python", "Redis"],
    },
  ];

  return (
    <div className="space-y-16">
      {/* Hero Section */}
      <section className="min-h-screen flex items-center justify-center">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          {heroContent.map((content, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="text-center max-w-4xl mx-auto"
            >
              <motion.h1
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2, duration: 0.8 }}
                className="text-5xl md:text-7xl font-bold text-gray-900 mb-6"
              >
                {content.title}
              </motion.h1>
              <motion.p
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4, duration: 0.8 }}
                className="text-xl md:text-2xl text-gray-600 mb-8"
              >
                {content.subtitle}
              </motion.p>
              <motion.p
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6, duration: 0.8 }}
                className="text-lg text-gray-500 mb-12 max-w-2xl mx-auto"
              >
                {content.description}
              </motion.p>
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8, duration: 0.8 }}
                className="flex flex-col sm:flex-row gap-4 justify-center"
              >
                {content.buttons.map((button, btnIndex) => (
                  <Link
                    key={btnIndex}
                    to={button.link}
                    className={`btn btn-${button.variant} inline-block text-center`}
                  >
                    {button.text}
                  </Link>
                ))}
              </motion.div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-gray-900 mb-4">我的技能</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              专注于现代Web开发技术，提供完整的解决方案
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1, duration: 0.8 }}
                viewport={{ once: true }}
                className="bg-white p-8 rounded-xl shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="text-4xl mb-4">{feature.icon}</div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">
                  {feature.title}
                </h3>
                <p className="text-gray-600">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-gray-900 mb-4">最近项目</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              我最近完成的一些项目，展示了我技术能力和创新思维
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {recentProjects.map((project, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1, duration: 0.8 }}
                viewport={{ once: true }}
                className="bg-white p-8 rounded-xl shadow-sm hover:shadow-lg transition-shadow"
              >
                <h3 className="text-2xl font-semibold text-gray-900 mb-4">
                  {project.title}
                </h3>
                <p className="text-gray-600 mb-6">{project.description}</p>
                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech, techIndex) => (
                    <span
                      key={techIndex}
                      className="px-3 py-1 bg-primary-100 text-primary-700 rounded-full text-sm"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mt-12"
          >
            <Link to="/about" className="btn btn-primary">
              查看更多项目
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;