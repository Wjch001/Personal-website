import { useState } from 'react';
import { motion } from 'framer-motion';
import { getResumePDF } from '../utils/pdfManager';

const ResumePage = () => {
  const [activeTab, setActiveTab] = useState('experience');
  const [resumePDF, setResumePDF] = useState<{ name: string; url: string } | null>(null);

  // 获取简历PDF
  const fetchResumePDF = () => {
    const pdf = getResumePDF();
    setResumePDF(pdf);
  };

  // 组件挂载时获取简历PDF
  useState(() => {
    fetchResumePDF();
  }, []);

  const tabs = [
    { id: 'experience', label: '工作经历' },
    { id: 'education', label: '教育背景' },
    { id: 'projects', label: '项目经验' },
    { id: 'certificates', label: '证书资质' },
  ];

  const experience = [
    {
      company: "科技公司 A",
      position: "高级前端工程师",
      period: "2022.03 - 至今",
      location: "北京",
      description: "负责公司核心产品的前端架构设计和开发",
      achievements: [
        "主导重构公司主产品前端架构，性能提升40%",
        "建立前端组件库，提高团队开发效率30%",
        "指导初级开发人员，提升团队整体技术水平",
        "实施CI/CD流程，减少部署时间50%",
      ],
    },
    {
      company: "科技公司 B",
      position: "全栈开发工程师",
      period: "2020.06 - 2022.02",
      location: "上海",
      description: "参与企业级SaaS平台的开发",
      achievements: [
        "开发用户管理模块，支持10万+用户并发",
        "设计RESTful API，日均处理请求100万+",
        "优化数据库查询，响应时间减少60%",
        "参与需求分析和技术方案设计",
      ],
    },
  ];

  const education = [
    {
      institution: "某知名大学",
      degree: "计算机科学与技术 学士",
      period: "2016.09 - 2020.06",
      description: "主修课程：数据结构、算法、计算机网络、数据库系统",
      honors: ["优秀毕业生", "国家奖学金", "ACM竞赛省级二等奖"],
    },
  ];

  const projects = [
    {
      name: "企业管理系统",
      period: "2023.01 - 2023.06",
      role: "技术负责人",
      description: "为中小企业开发的一站式管理平台",
      technologies: ["React", "Node.js", "MongoDB", "Ant Design"],
      achievements: [
        "设计系统架构，支持10+业务模块",
        "实现权限管理系统，支持RBAC模型",
        "开发数据可视化大屏，实时展示业务数据",
      ],
    },
    {
      name: "移动电商APP",
      period: "2022.08 - 2022.12",
      role: "前端开发",
      description: "跨平台移动电商解决方案",
      technologies: ["React Native", "Redux", "Firebase"],
      achievements: [
        "实现商品浏览、购物车、订单等核心功能",
        "优化应用启动速度，提升用户体验",
        "集成第三方支付，支持多种支付方式",
      ],
    },
  ];

  const certificates = [
    {
      name: "AWS Certified Developer",
      issuer: "Amazon Web Services",
      date: "2023.08",
      credentialId: "AWS-CERT-123456",
    },
    {
      name: "PMP项目管理专业人士",
      issuer: "PMI",
      date: "2022.05",
      credentialId: "PMI-CERT-789012",
    },
    {
      name: "前端高级工程师",
      issuer: "工信部",
      date: "2021.10",
      credentialId: "IT-CERT-345678",
    },
  ];

  const renderTabContent = () => {
    switch (activeTab) {
      case 'experience':
        return (
          <div className="space-y-6">
            {experience.map((exp, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                viewport={{ once: true }}
                className="bg-white p-6 rounded-lg shadow-sm border-l-4 border-primary-500"
              >
                <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-3">
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900">{exp.company}</h3>
                    <p className="text-primary-600 font-medium">{exp.position}</p>
                    <p className="text-gray-600 text-sm">{exp.location}</p>
                  </div>
                  <span className="text-gray-600 font-medium whitespace-nowrap mt-1 md:mt-0">
                    {exp.period}
                  </span>
                </div>
                <p className="text-gray-700 mb-3">{exp.description}</p>
                <div>
                  <h4 className="font-semibold text-gray-800 mb-2">主要成就：</h4>
                  <ul className="space-y-1">
                    {exp.achievements.map((achievement, achIndex) => (
                      <li key={achIndex} className="text-gray-600 flex items-start">
                        <span className="text-primary-500 mr-2">•</span>
                        {achievement}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>
        );

      case 'education':
        return (
          <div className="space-y-6">
            {education.map((edu, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                viewport={{ once: true }}
                className="bg-white p-6 rounded-lg shadow-sm border-l-4 border-primary-500"
              >
                <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-3">
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900">{edu.institution}</h3>
                    <p className="text-primary-600 font-medium">{edu.degree}</p>
                  </div>
                  <span className="text-gray-600 font-medium whitespace-nowrap mt-1 md:mt-0">
                    {edu.period}
                  </span>
                </div>
                <p className="text-gray-700 mb-3">{edu.description}</p>
                <div>
                  <h4 className="font-semibold text-gray-800 mb-2">荣誉奖项：</h4>
                  <ul className="space-y-1">
                    {edu.honors.map((honor, honorIndex) => (
                      <li key={honorIndex} className="text-gray-600 flex items-start">
                        <span className="text-primary-500 mr-2">🏆</span>
                        {honor}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>
        );

      case 'projects':
        return (
          <div className="space-y-6">
            {projects.map((project, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                viewport={{ once: true }}
                className="bg-white p-6 rounded-lg shadow-sm border-l-4 border-primary-500"
              >
                <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-3">
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900">{project.name}</h3>
                    <p className="text-primary-600 font-medium">{project.role}</p>
                  </div>
                  <span className="text-gray-600 font-medium whitespace-nowrap mt-1 md:mt-0">
                    {project.period}
                  </span>
                </div>
                <p className="text-gray-700 mb-3">{project.description}</p>
                <div className="mb-3">
                  <h4 className="font-semibold text-gray-800 mb-2">技术栈：</h4>
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech, techIndex) => (
                      <span key={techIndex} className="px-3 py-1 bg-primary-100 text-primary-700 rounded-full text-sm">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-800 mb-2">项目成果：</h4>
                  <ul className="space-y-1">
                    {project.achievements.map((achievement, achIndex) => (
                      <li key={achIndex} className="text-gray-600 flex items-start">
                        <span className="text-primary-500 mr-2">✓</span>
                        {achievement}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>
        );

      case 'certificates':
        return (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {certificates.map((cert, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                viewport={{ once: true }}
                className="bg-white p-6 rounded-lg shadow-sm border-l-4 border-primary-500"
              >
                <h3 className="text-lg font-semibold text-gray-900 mb-2">{cert.name}</h3>
                <p className="text-primary-600 mb-1">{cert.issuer}</p>
                <p className="text-gray-600 text-sm mb-2">{cert.date}</p>
                <p className="text-xs text-gray-500 font-mono">证书编号: {cert.credentialId}</p>
              </motion.div>
            ))}
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h1 className="text-4xl font-bold text-gray-900 mb-4">个人简历</h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            详细了解我的工作经历、教育背景和项目经验
          </p>
        </motion.div>

        {/* Download Resume Button */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-8"
        >
          {resumePDF ? (
            <a
              href={resumePDF.url}
              download={resumePDF.name}
              className="btn btn-primary inline-block"
            >
              下载 PDF 简历
            </a>
          ) : (
            <div className="text-gray-500">
              <p>暂无简历PDF，请先在PDF管理页面上传简历</p>
              <a href="/pdf" className="text-primary-600 hover:text-primary-700 underline">
                前往PDF管理页面
              </a>
            </div>
          )}
        </motion.div>

        {/* Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.8 }}
          viewport={{ once: true }}
          className="flex flex-wrap justify-center gap-4 mb-12"
        >
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-6 py-3 rounded-lg font-medium transition-colors ${
                activeTab === tab.id
                  ? 'bg-primary-600 text-white'
                  : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </motion.div>

        {/* Tab Content */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.8 }}
          viewport={{ once: true }}
        >
          {renderTabContent()}
        </motion.div>
      </div>
    </div>
  );
};

export default ResumePage;