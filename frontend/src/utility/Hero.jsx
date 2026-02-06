import { Button } from "@/components/ui/button";
import { FiGithub, FiLinkedin, FiMail, FiDownload } from "react-icons/fi";
import { HiArrowDown } from "react-icons/hi";
import { motion } from "framer-motion";
import { fadeUp, container } from "../lib/animations"; // relative path
import hero from "../assets/hero.jpg";

const Hero = () => {
  const scrollToSection = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <motion.section
      id="hero"
      className="min-h-screen flex items-center justify-center px-4 relative"
      variants={container}
      initial="hidden"
      animate="visible"
    >
      <div className="container mx-auto max-w-6xl">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* ---------------- LEFT CONTENT ---------------- */}
          <motion.div
            className="space-y-6 text-center md:text-left"
            variants={container}
          >
            <motion.p
              variants={fadeUp}
              className="text-primary text-lg md:text-xl font-medium"
            >
              Hi, I'm
            </motion.p>

            <motion.h1
              variants={fadeUp}
              className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold"
            >
              Shohag Miah
            </motion.h1>

            <motion.h2
              variants={fadeUp}
              className="text-2xl sm:text-3xl md:text-4xl font-semibold text-muted-foreground"
            >
              Full Stack Developer
            </motion.h2>

            <motion.p
              variants={fadeUp}
              className="text-base md:text-lg text-muted-foreground max-w-xl mx-auto md:mx-0"
            >
              Computing and Information Technology student with 3.5 years of web
              development experience. Passionate about building scalable and
              user-friendly applications.
            </motion.p>

            {/* Buttons */}
            <motion.div
              variants={fadeUp}
              className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start"
            >
              <motion.div
                whileHover={{ scale: 1.08 }}
                whileTap={{ scale: 0.95 }}
              >
                <Button size="lg" onClick={() => scrollToSection("projects")}>
                  View My Work
                </Button>
              </motion.div>

              <motion.div
                whileHover={{ scale: 1.08 }}
                whileTap={{ scale: 0.95 }}
              >
                <Button
                  size="lg"
                  variant="outline"
                  className="flex items-center gap-2"
                >
                  <FiDownload />
                  Download CV
                </Button>
              </motion.div>
            </motion.div>

            {/* Socials */}
            <motion.div
              variants={fadeUp}
              className="flex gap-4 justify-center md:justify-start pt-4"
            >
              <motion.a
                whileHover={{ scale: 1.2, y: -4 }}
                className="p-3 rounded-full border border-border"
              >
                <FiGithub className="text-xl" />
              </motion.a>
              <motion.a
                whileHover={{ scale: 1.2, y: -4 }}
                className="p-3 rounded-full border border-border"
              >
                <FiLinkedin className="text-xl" />
              </motion.a>
              <motion.a
                whileHover={{ scale: 1.2, y: -4 }}
                className="p-3 rounded-full border border-border"
              >
                <FiMail className="text-xl" />
              </motion.a>
            </motion.div>
          </motion.div>

          {/* ---------------- RIGHT CONTENT ---------------- */}
          <motion.div
            variants={fadeUp} // Animate the whole right content
            className="relative"
          >
            <div className="relative w-full aspect-square max-w-lg mx-auto">
              {/* Animated gradient background */}
              {/* Animated gradient background */}
              <motion.div
                className="absolute inset-0 bg-gradient-to-br from-primary/20 to-accent/20 rounded-full blur-3xl"
                animate={{ scale: [1, 1.05, 1] }}
                transition={{
                  duration: 6,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              />

              {/* Profile image with mix-blend */}
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                className="relative w-full h-full rounded-full bg-gradient-to-br from-primary to-accent p-1 overflow-hidden"
              >
                <img
                  src={hero}
                  alt="Shohag Miah"
                  className="w-full h-full object-cover rounded-full mix-blend-overlay" // <-- Tailwind mix-blend
                />
              </motion.div>

              {/* Floating elements */}
              <motion.div
                className="absolute -top-4 -right-4 bg-card border border-border rounded-lg p-4 shadow-lg"
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 3, repeat: Infinity }}
              >
                <p className="text-sm font-semibold">3.5+ Years</p>
                <p className="text-xs text-muted-foreground">Experience</p>
              </motion.div>

              <motion.div
                className="absolute -bottom-4 -left-4 bg-card border border-border rounded-lg p-4 shadow-lg"
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 3, repeat: Infinity, delay: 1 }}
              >
                <p className="text-sm font-semibold">Full Stack</p>
                <p className="text-xs text-muted-foreground">Developer</p>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll Down Indicator */}
      <motion.button
        onClick={() => scrollToSection("about")}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 1.5, repeat: Infinity }}
      >
        <HiArrowDown className="text-3xl" />
      </motion.button>
    </motion.section>
  );
};

export default Hero;
