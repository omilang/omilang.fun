import { useContext } from "react";
import { images } from "../config/images";
import TerminalCommand from "./terminal-command";
import { terminalTiming } from "./terminal-timing";
import CodeWindowDots from "./code-window-dots";
import SlideSection from "./slider/slide-section";
import { motion } from "motion/react";
import { SliderContext } from "./slider/slider-context";
import TypewriterText from "./slider/typewriter-text";

const intro = {
    hidden: { opacity: 0, x: -24, y: 10, scale: 0.985, filter: "blur(5px)" },
    show: { opacity: 1, x: 0, y: 0, scale: 1, filter: "blur(0px)" },
};

const panels = {
    hidden: { opacity: 0, x: 30, y: 6, filter: "blur(5px)" },
    show: { opacity: 1, x: 0, y: 0, filter: "blur(0px)" },
};

const timing = terminalTiming("omi lint example.omi");

export default function Linter() {
  const { currentSlide } = useContext(SliderContext);
  const isActive = currentSlide === 3;

  return (
    <SlideSection index={3} className="bg-section-linter">
        <motion.div
            className="box-border flex h-dvh flex-col items-center justify-center gap-5 px-4 py-6 sm:gap-10 sm:px-8 sm:py-16 lg:flex-row lg:items-center lg:justify-between lg:px-12 lg:py-0 compact-slide:flex-row compact-slide:gap-4 compact-slide:px-4 compact-slide:py-0"
            initial="hidden"
            animate={isActive ? "show" : "hidden"}
        >
            <motion.div className="w-full max-w-3xl lg:max-w-4xl" variants={intro} transition={{ duration: 0.46, ease: [0.22, 1, 0.36, 1] }}>
                <h1 className="rounded-lg flex flex-row items-center gap-3 bg-code-panel px-4 py-4 text-5xl text-white sm:text-7xl lg:px-4 lg:py-6 lg:text-6xl xl:text-[5rem] 2xl:text-[8rem] compact-slide:text-[min(4.5vw,36px)] compact-slide:py-2">
                    <motion.img
                        src={images.ICONS.CONFIG}
                        alt=""
                        className="h-16 w-16 sm:h-24 sm:w-24 lg:h-24 lg:w-24 2xl:w-40 2xl:h-40 xl:w-30 xl:h-30 compact-slide:size-12"
                        initial={{ rotate: 0 }}
                        animate={isActive ? { rotate: 180 } : { rotate: 0 }}
                        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                    />
                    <span className="text-section-linter">Linter</span>
                </h1>
                <p className="mt-3 text-xl leading-snug sm:text-3xl lg:text-4xl xl:text-4xl 2xl:text-5xl compact-slide:text-base">
                    <TypewriterText
                        text="Omi has a built-in linter to maintain a consistent code style"
                        active={isActive}
                    />
                </p>
            </motion.div>

            <motion.div className="w-full max-w-4xl xl:max-w-5xl" variants={panels} transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}>
                <span className="mb-3 flex gap-2 flex-row justify-between">
                    <h1 className="text-2xl font-bold sm:text-4xl compact-slide:text-xl">Config</h1>
                    <code className="min-w-31 w-fit rounded-lg bg-zinc-800/70 px-4 p-1.5 text-center text-sm text-zinc-200 sm:text-lg compact-slide:min-w-0 compact-slide:text-xs">
                        .omilint
                    </code>
                </span>
                <div className="flex w-full flex-col rounded-lg bg-code-panel text-sm sm:text-lg lg:text-3xl compact-slide:text-[clamp(11px,3.8dvh,16px)]">
                    <CodeWindowDots className="compact-slide:my-2 compact-slide:pt-0" />

                    <code className="px-4 text-white sm:px-6 lg:px-8">
                        <div>
                            <span>{"["}</span>
                            <span className="text-syntax-green">general</span>
                            <span>{"]"}</span>
                        </div>
                        <div>
                            <span className="text-syntax-pink">level </span>
                            <span>= </span>
                            <span>warning</span>
                        </div>
                        <div>
                            <span>{"["}</span>
                            <span className="text-syntax-green">rules</span>
                            <span>{"]"}</span>
                        </div>
                        <div>
                            <span className="text-syntax-pink">undefined-var </span>
                            <span>= </span>
                            <span className="text-syntax-cyan">true</span>
                        </div>
                        <div>
                            <span className="text-syntax-pink">unused-var </span>
                            <span>= </span>
                            <span className="text-syntax-cyan">true</span>
                        </div>
                    </code>

                    <div className="mt-4 rounded-b-lg bg-black/20 px-4 py-3 text-white sm:mt-6 sm:px-6 sm:py-4 lg:px-8 compact-slide:mt-2 compact-slide:py-2">
                        <p className="mb-2 text-sm sm:text-xl compact-slide:mb-1 compact-slide:text-sm">Terminal</p>
                        <code className="block wrap-anywhere text-sm sm:text-lg lg:text-2xl compact-slide:text-[clamp(11px,3.8dvh,14px)]">
                            <TerminalCommand timing={timing}>
                                <span className="text-syntax-green">No lint issues found.</span>
                            </TerminalCommand>
                        </code>
                    </div>
                </div>
                </motion.div>
            </motion.div>
    </SlideSection>
  )
}
