import { useContext } from "react";
import SlideSection from "./slider/slide-section";
import { motion } from "motion/react";
import { SliderContext } from "./slider/slider-context";
import { links } from "@/config/links";

export default function Footer() {
  const { currentSlide } = useContext(SliderContext);
  const isActive = currentSlide === 9;

  return (
  <SlideSection index={9} dockBottom className="flex flex-col items-center justify-between gap-2 bg-site-background px-4 py-3 text-white sm:flex-row sm:px-6">
        <motion.span
          initial={{ opacity: 0, x: -14, filter: "blur(4px)" }}
          animate={isActive ? { opacity: 1, x: 0, filter: "blur(0px)" } : { opacity: 0, x: -14, filter: "blur(4px)" }}
          transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
        >
          © 2026
        </motion.span>
        <motion.span
          initial={{ opacity: 0, x: 14, filter: "blur(4px)" }}
          animate={isActive ? { opacity: 1, x: 0, filter: "blur(0px)" } : { opacity: 0, x: 14, filter: "blur(4px)" }}
          transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
        >
            <span>by </span>
            <a href={links.QUALSU} className="transition-colors duration-300 text-accent-green hover:text-accent-green-dark">Qualsu</a>
        </motion.span>
    </SlideSection>
  )
}
