import { motion } from 'framer-motion'

interface TechItem {
  name: string
  color: string
}

const categories: { title: string; items: TechItem[] }[] = [
  {
    title: 'AI / ML',
    items: [
      { name: 'Python', color: '#3776AB' },
      { name: 'PyTorch', color: '#EE4C2C' },
      { name: 'LangChain', color: '#1C3C3C' },
      { name: 'Claude API', color: '#D97757' },
      { name: 'OpenAI', color: '#412991' },
      { name: 'HuggingFace', color: '#FFD21E' },
    ],
  },
  {
    title: 'Infrastructure',
    items: [
      { name: 'Docker', color: '#2496ED' },
      { name: 'CUDA', color: '#76B900' },
      { name: 'TPU', color: '#4285F4' },
      { name: 'GitHub Actions', color: '#2088FF' },
    ],
  },
  {
    title: 'Autonomous Driving',
    items: [
      { name: 'ROS', color: '#22314E' },
      { name: 'OpenCV', color: '#5C3EE8' },
      { name: 'C++', color: '#00599C' },
      { name: 'PCL', color: '#4A90D9' },
    ],
  },
  {
    title: 'Tools',
    items: [
      { name: 'Git', color: '#F05032' },
      { name: 'Linux', color: '#FCC624' },
      { name: 'Jupyter', color: '#F37626' },
      { name: 'VS Code', color: '#007ACC' },
    ],
  },
]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
  },
}

const itemVariants = {
  hidden: { opacity: 0, scale: 0.8 },
  visible: { opacity: 1, scale: 1 },
}

function TechStack() {
  return (
    <section id="tech" className="py-20 px-6 bg-dark-800/50">
      <div className="max-w-5xl mx-auto">
        <motion.h2
          className="text-3xl md:text-4xl font-bold mb-16 text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <span className="text-primary">Tech</span> Stack
        </motion.h2>

        <div className="space-y-12">
          {categories.map((category) => (
            <div key={category.title}>
              <h3 className="text-lg font-semibold text-gray-400 mb-4 font-mono">
                {category.title}
              </h3>
              <motion.div
                className="flex flex-wrap gap-3"
                variants={containerVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
              >
                {category.items.map((item) => (
                  <motion.div
                    key={item.name}
                    variants={itemVariants}
                    whileHover={{ scale: 1.1, y: -4 }}
                    className="px-4 py-2 rounded-lg border border-dark-600 bg-dark-700 text-sm font-medium cursor-default transition-shadow hover:shadow-lg"
                    style={{
                      borderColor: item.color + '40',
                      boxShadow: `0 0 0 0 ${item.color}00`,
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.borderColor = item.color
                      e.currentTarget.style.boxShadow = `0 0 20px ${item.color}30`
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.borderColor = item.color + '40'
                      e.currentTarget.style.boxShadow = `0 0 0 0 ${item.color}00`
                    }}
                  >
                    {item.name}
                  </motion.div>
                ))}
              </motion.div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default TechStack
