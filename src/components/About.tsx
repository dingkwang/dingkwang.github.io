import { motion } from 'framer-motion'

function About() {
  return (
    <section id="about" className="py-20 px-6">
      <div className="max-w-4xl mx-auto">
        <motion.h2
          className="text-3xl md:text-4xl font-bold mb-12 text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <span className="text-primary">About</span> Me
        </motion.h2>

        <motion.div
          className="space-y-6 text-lg text-gray-300 leading-relaxed"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <p>
            Software Engineer at{' '}
            <span className="text-primary font-semibold">Tesla</span>, building
            AI agents and infrastructure for automated test generation within
            vehicle software CI/CD pipelines. I work at the intersection of{' '}
            <span className="text-secondary">Large Language Models</span>,{' '}
            <span className="text-secondary">autonomous driving</span>, and{' '}
            <span className="text-secondary">data-driven systems</span>.
          </p>

          <p>
            Previously at{' '}
            <span className="font-semibold text-gray-100">Aeva</span> as a
            Perception Validation Engineer working on FMCW LIDAR systems, and at
            the{' '}
            <a
              href="https://focus.ece.ufl.edu/team/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary hover:underline"
            >
              FOCUS Lab @ University of Florida
            </a>{' '}
            researching drone and autonomous vehicle perception.
          </p>

          <p>
            Currently exploring{' '}
            <span className="text-accent">reinforcement learning</span> and{' '}
            <span className="text-accent">AI agent frameworks</span>. I
            contribute to open-source projects and share insights through
            articles on Medium.
          </p>
        </motion.div>
      </div>
    </section>
  )
}

export default About
