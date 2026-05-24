import { motion } from "motion/react";
import { Briefcase, GraduationCap, MapPin, Phone } from "lucide-react";

const experiences = [
  {
    company: "Fusion Practices Technologies Private Limited",
    position: "Video Editor & Graphic Designer",
    period: "July 2021 - Present",
    highlights: [
      "Edit and produce IT training videos with durations of 5–6 hours, ensuring high-quality content delivery and professional post-production.",
      "Create marketing creatives for Instagram, LinkedIn, and Google Ads campaigns.",
      "Design promotional materials and visual assets aligned with brand guidelines.",
      "Edit short-form marketing content including reels and social media videos to increase engagement and reach.",
      "Collaborate with marketing teams for campaign execution and content optimization.",
    ],
  },
  {
    company: "Sukrut Creation, Mumbai",
    position: "Video Editor & Graphic Designer",
    period: "2019 - 2021",
    highlights: [
      "Managed creative requirements for 4–5 clients across social media platforms.",
      "Edited reels and short-form videos for Instagram marketing campaigns.",
      "Designed social media creatives, promotional posts, and branding materials.",
      "Coordinated with clients to deliver content aligned with their marketing goals and brand identity.",
    ],
  },
  {
    company: "Lionbridge Technologies, Mumbai",
    position: "Product Image Annotator",
    period: "2018 - 2019",
    highlights: [
      "Developed, tested, and deployed web applications using Django, focusing on data integrity and user verification workflows",
      "Built responsive and user-friendly interfaces while optimizing backend performance through efficient Django views and database models",
      "Managed deployment of application releases to client servers for regional banks including Sindhudurg Bank, Thiruvalla Bank, and Hanumanta Bank",
      "Provided CMS training and backend support to client teams, improving system adoption and reducing operational support requests",
    ],
  },
];

const education = [
  {
    institution: "Bharati Vidyapeeth College Of Architecture",
    degree: "Bachelor of Architecture",
    period: "2018-2023",
  },
  {
    institution: "Bharati Vidyapeeth Institute Of Technology",
    degree: "Diploma in Mechanical Engineering",
    period: "2014-2017",
  },
];

export function About() {
  return (
    <div className="min-h-screen pt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-16"
        >
          <h1 className="text-4xl md:text-5xl text-red-500 mb-6">
            About Me
          </h1>
          <p className="text-xl text-slate-300 max-w-3xl leading-relaxed">
            With a foundation in architecture, I mastered the art of design and evolved into a multidisciplinary creative. I specialize in visual storytelling blending video editing, graphic design, and brand strategy to craft identities that connect and convert. From scroll stopping content to full-scale brand builds, I turn ideas into impactful visuals.
          </p>
        </motion.div>

        {/* Contact Info */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mb-16 grid sm:grid-cols-2 gap-4"
        >
          <div className="flex items-center gap-3 text-slate-300">
            <MapPin className="text-slate-300" size={20} />
            <span>Panvel, Navi Mumbai</span>
          </div>
          <div className="flex items-center gap-3 text-slate-300">
            <Phone className="text-slate-300" size={20} />
            <span>+91 8652012693</span>
          </div>
        </motion.div>

        {/* Experience Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="mb-16"
        >
          <div className="flex items-center gap-3 mb-8">
            <Briefcase className="text-slate-300" size={28} />
            <h2 className="text-3xl text-white">Experience</h2>
          </div>

          <div className="space-y-8">
            {experiences.map((exp, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.4 + index * 0.1 }}
                className="bg-red-800/50 border border-red-800/50 rounded-xl p-6 hover:border-red-700/50 transition-colors"
              >
                <h3 className="text-xl text-white mb-1">
                  {exp.position}
                </h3>
                <p className="text-slate-300 mb-2">{exp.company}</p>
                <p className="text-sm text-slate-300 mb-4">{exp.period}</p>
                <ul className="space-y-2">
                  {exp.highlights.map((highlight, idx) => (
                    <li
                      key={idx}
                      className="text-slate-300 flex items-start gap-2"
                    >
                      <span className="text-red-400 mt-1.5">•</span>
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Education Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
        >
          <div className="flex items-center gap-3 mb-8">
            <GraduationCap className="text-slate-300" size={28} />
            <h2 className="text-3xl text-white">Education</h2>
          </div>

          <div className="space-y-6">
            {education.map((edu, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.7 + index * 0.1 }}
                className="bg-red-800/50 border border-red-800/50 rounded-xl p-6 hover:border-red-700/50 transition-colors"
              >
                <h3 className="text-xl text-white mb-1">
                  {edu.degree}
                </h3>
                <p className="text-slate-300 mb-2">{edu.institution}</p>
                <p className="text-sm text-slate-300 mb-2">{edu.period}</p>
                {edu.note && (
                  <p className="text-slate-300 text-sm">{edu.note}</p>
                )}
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}