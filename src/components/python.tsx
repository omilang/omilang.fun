import { useContext } from "react";
import CodeWindowDots from "./code-window-dots";
import SlideSection from "./slider/slide-section";
import { motion } from "motion/react";
import { SliderContext } from "./slider/slider-context";
import TypewriterText from "./slider/typewriter-text";

const preview = {
  hidden: { opacity: 0, x: -26, y: 10, rotate: -1.2, filter: "blur(6px)" },
  show: { opacity: 1, x: 0, y: 0, rotate: 0, filter: "blur(0px)" },
};

const content = {
  hidden: { opacity: 0, x: 26, y: 12, scale: 0.985, filter: "blur(4px)" },
  show: { opacity: 1, x: 0, y: 0, scale: 1, filter: "blur(0px)" },
};

export default function Python() {
  const { currentSlide } = useContext(SliderContext);
  const isActive = currentSlide === 7;

  return (
    <SlideSection index={7} className="bg-section-python">
        <motion.div
            className="flex min-h-screen flex-col items-center justify-center gap-10 px-4 py-24 sm:px-8 lg:flex-row lg:items-center lg:justify-between lg:px-12 lg:py-0"
            initial="hidden"
            animate={isActive ? "show" : "hidden"}
          transition={{ staggerChildren: 0.12 }}
        >
          <motion.div className="flex w-full max-w-4xl flex-col rounded-lg bg-python-panel pb-6 text-sm sm:pb-8 sm:text-lg lg:max-w-5xl lg:text-3xl" variants={preview} transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}>
            <CodeWindowDots />

            <code className="flex flex-col px-4 text-white sm:px-6 lg:px-8">
              <div>
                <span className="text-syntax-violet">@import </span>
                <span className="text-syntax-lime">"omi:python" </span>
                <span className="text-syntax-violet">as </span>
                <span className="text-syntax-gold">py</span>
              </div>
              <div className="mt-6">
                <span className="text-syntax-violet">var </span>
                <span className="text-syntax-red">math</span>
                <span className="text-syntax-blue-cyan">: </span>
                <span className="text-syntax-gold">py.lib</span>
                <span className="text-syntax-blue-cyan"> = </span>
                <span className="text-syntax-gold">py</span>
                <span className="text-zinc-300">.</span>
                <span className="text-syntax-light-blue">import</span>
                <span className="text-syntax-orange">(</span>
                <span className="text-syntax-lime">"math"</span>
                <span className="text-syntax-orange">)</span>
              </div>
              <div>
                <span className="text-syntax-violet">var </span>
                <span className="text-syntax-red">root</span>
                <span className="text-syntax-blue-cyan">: </span>
                <span className="text-syntax-gold">float</span>
                <span className="text-syntax-blue-cyan"> = </span>
                <span className="text-syntax-gold">py</span>
                <span className="text-zinc-300">.</span>
                <span className="text-syntax-light-blue">call</span>
                <span className="text-syntax-orange">(</span>
                <span className="text-syntax-red">math</span>
                <span className="text-zinc-300">, </span>
                <span className="text-syntax-lime">"sqrt"</span>
                <span className="text-zinc-300">, </span>
                <span className="text-syntax-orange">81</span>
                <span className="text-syntax-orange">)</span>
              </div>
              <div>
                <span className="text-syntax-light-blue">println</span>
                <span className="text-syntax-orange">(</span>
                <span className="text-syntax-red">root</span>
                <span className="text-syntax-orange">) </span>
                <span className="text-syntax-comment">// 9.0</span>
              </div>
            </code>
          </motion.div>

            <motion.div className="w-full max-w-3xl text-white lg:max-w-5xl lg:text-right" variants={content} transition={{ duration: 0.44, ease: [0.22, 1, 0.36, 1] }}>
              <h1 className="rounded-lg bg-python-panel px-4 py-4 text-4xl sm:text-7xl lg:py-6 lg:text-6xl xl:text-[6rem] 2xl:text-[8rem]">
                    <span className="text-syntax-lime">omi:</span>
                    <span className="text-syntax-blue">pyt</span>
                    <span className="text-syntax-yellow">hon</span>
                </h1>
              <p className="mt-3 text-xl leading-snug sm:text-3xl lg:text-4xl xl:text-4xl 2xl:text-5xl">
                    <TypewriterText
                      text="Import Python modules and call their functions from Omi"
                      active={isActive}
                    />
                </p>
            </motion.div>
        </motion.div>
    </SlideSection>
  )
}
