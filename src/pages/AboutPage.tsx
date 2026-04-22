import { motion } from 'framer-motion';

const AboutPage = () => {
  const skills = [
    { category: "前端技术", items: ["React", "Vue.js", "TypeScript", "JavaScript", "HTML5", "CSS3", "Tailwind CSS", "Next.js"] },
    { category: "后端技术", items: ["Node.js", "Express", "Python", "Java", "MySQL", "MongoDB", "Redis", "RESTful API"] },
    { category: "开发工具", items: ["Git", "Docker", "AWS", "CI/CD", "VS Code", "Webpack", "Jest", "Figma"] },
    { category: "软技能", items: ["团队协作", "项目管理", "问题解决", "沟通能力", "持续学习", "代码审查"] },
  ];

  const experience = [
    {
      company: "科技公司 A",
      position: "高级前端工程师",
      period: "2022 - 至今",
      description: "负责公司主要产品的前端架构设计和开发，优化用户体验，提升性能。",
    },
    {
      company: "科技公司 B",
      position: "全栈开发工程师",
      period: "2020 - 2022",
      description: "参与多个项目的全栈开发，负责前后端接口对接和数据库设计。",
    },
    {
      company: "创业公司",
      position: "初级开发工程师",
      period: "2019 - 2020",
      description: "从零开始参与产品开发，学习并掌握现代Web开发技术栈。",
    },
  ];

  return (
    <div className="min-h-screen py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* About Me Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h1 className="text-4xl font-bold text-gray-900 mb-4">关于我</h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            了解我的背景、技能和工作经历
          </p>
        </motion.div>

        {/* Personal Introduction */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.8 }}
          viewport={{ once: true }}
          className="bg-white p-8 rounded-xl shadow-sm mb-16"
        >
          <h2 className="text-3xl font-semibold text-gray-900 mb-6">个人简介</h2>
          <div className="prose prose-lg max-w-none text-gray-600">
            <p className="mb-4">
              我是一名充满激情的全栈开发者，拥有5年的Web开发经验。我热爱编程，
              享受将创意转化为现实的过程。在前端开发方面，我精通React和Vue.js等现代框架；
              在后端开发方面，我熟练使用Node.js和Python等技术。
            </p>
            <p className="mb-4">
              我相信代码的质量不仅在于功能实现，更在于可维护性和可扩展性。
              因此，我注重编写整洁、高效的代码，并遵循最佳实践。
            </p>
            <p>
              在工作之余，我喜欢学习新技术、参加技术社区活动，并通过写博客分享我的经验和见解。
              我也是一个开源爱好者，积极参与各种开源项目。
            </p>
          </div>
        </motion.div>

        {/* Skills Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.8 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <h2 className="text-3xl font-semibold text-gray-900 mb-8 text-center">技能专长</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {skills.map((skillCategory, index) => (
              <div key={index} className="bg-gray-50 p-6 rounded-lg">
                <h3 className="text-xl font-semibold text-gray-800 mb-4">{skillCategory.category}</h3>
                <div className="flex flex-wrap gap-2">
                  {skillCategory.items.map((skill, skillIndex) => (
                    <span
                      key={skillIndex}
                      className="px-4 py-2 bg-white text-primary-600 rounded-full text-sm font-medium shadow-sm"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Experience Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl font-semibold text-gray-900 mb-8 text-center">工作经历</h2>
          <div className="space-y-8">
            {experience.map((exp, index) => (
              <div key={index} className="bg-white p-6 rounded-xl shadow-sm border-l-4 border-primary-500">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-2">
                  <h3 className="text-xl font-semibold text-gray-900">{exp.company}</h3>
                  <span className="text-gray-600 font-medium">{exp.period}</span>
                </div>
                <p className="text-primary-600 font-medium mb-3">{exp.position}</p>
                <p className="text-gray-600">{exp.description}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default AboutPage;