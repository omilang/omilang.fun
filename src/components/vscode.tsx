import { useContext } from "react";
import { Button } from "./ui/button";
import SlideSection from "./slider/slide-section";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { SliderContext } from "./slider/slider-context";
import TypewriterText from "./slider/typewriter-text";
import { links } from "@/config/links";
import VSCodeEditor from "./vscode-editor";

const description = "Download our extension for convenient work!";

const content = {
    hidden: { opacity: 0, x: -24, y: 12, filter: "blur(6px)" },
    show: { opacity: 1, x: 0, y: 0, filter: "blur(0px)" },
};

const preview = {
    hidden: { opacity: 0, x: 34, y: 8, rotate: 1.1, scale: 0.985, filter: "blur(6px)" },
    show: { opacity: 1, x: 0, y: 0, rotate: 0, scale: 1, filter: "blur(0px)" },
};

export default function VSCode() {
  const { currentSlide } = useContext(SliderContext);
  const reducedMotion = useReducedMotion();
  const isActive = currentSlide === 8 || currentSlide === 9;

  return (
    <SlideSection index={8} keepVisibleOnSlides={[9]} className="bg-section-vscode">
      <AnimatePresence>
        {isActive && (
          <motion.div
              className="flex h-dvh flex-col items-center justify-center gap-5 px-4 sm:gap-10 sm:px-8 lg:flex-row lg:items-center lg:justify-between lg:px-12 compact-slide:flex-row compact-slide:gap-4 compact-slide:px-4"
              initial="hidden"
              animate="show"
              exit={{ opacity: 0, transition: { duration: 0.45 } }}
              transition={{ staggerChildren: 0.12 }}
          >
              <motion.div className="w-full min-w-0 max-w-3xl text-white lg:max-w-2xl lg:text-left" variants={content} transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}>
                  <h1 className="rounded-lg py-4 text-[min(12vw,3rem)] sm:text-7xl lg:px-4 lg:py-6 lg:text-6xl xl:text-7xl 2xl:text-8xl compact-slide:text-4xl compact-slide:py-2 bg-btn-purple px-2">
                      Using VS Code?
                  </h1>
                  <p className="mt-3 text-xl leading-snug sm:text-3xl lg:text-4xl 2xl:text-5xl compact-slide:text-base">
                      {reducedMotion ? description : <TypewriterText text={description} active />}
                  </p>
                  <motion.a href={links.EXTENSION} initial={{ opacity: 0, y: 10, scale: 0.98 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ duration: 0.32, delay: 0.12 }} className="mt-6 block">
                      <Button className="bg-btn-purple px-10 py-4 text-lg hover:bg-btn-purple-hover sm:px-18 sm:py-6 sm:text-2xl compact-slide:px-4 compact-slide:py-3 compact-slide:text-base">
                          Get extension
                      </Button>
                  </motion.a>
              </motion.div>

              <motion.div className="w-full min-w-0 max-w-4xl" variants={preview} transition={{ duration: 0.48, ease: [0.22, 1, 0.36, 1] }}>
                  <VSCodeEditor />
              </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </SlideSection>
  )
}
