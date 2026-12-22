import { useContext } from "react";
import { images } from "../config/images";
import TerminalCommand from "./terminal-command";
import { terminalTiming } from "./terminal-timing";
import CodeWindowDots from "./code-window-dots";
import SlideSection from "./slider/slide-section";
import { motion } from "motion/react";
import { SliderContext } from "./slider/slider-context";
import TypewriterText from "./slider/typewriter-text";

const title = "Linter";
const description = "Omi has a built-in linter to maintain a consistent code style";
const configLabel = "Config";
const fileExtension = ".omilint";
const terminalLabel = "Terminal";
const lintResult = "No lint issues found.";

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
    <SlideSection index={3} className="bg-[#D9D9D9]">
        <motion.div
            className="box-border flex h-dvh flex-col items-center justify-center gap-5 px-4 py-6 sm:gap-10 sm:px-8 sm:py-16 lg:flex-row lg:items-center lg:justify-between lg:px-12 lg:py-0 compact-slide:flex-row compact-slide:gap-4 compact-slide:px-4 compact-slide:py-0"
            initial="hidden"
            animate={isActive ? "show" : "hidden"}
            transition={{ staggerChildren: 0.14, delayChildren: 0.02 }}
        >
            <motion.div className="w-full max-w-3xl lg:max-w-4xl" variants={intro} transition={{ duration: 0.46, ease: [0.22, 1, 0.36, 1] }}>
                <h1 className="rounded-lg flex flex-row items-center gap-3 bg-[#2d2b55] px-4 py-4 text-5xl text-white sm:text-7xl lg:px-4 lg:py-6 lg:text-6xl xl:text-[5rem] 2xl:text-[8rem] compact-slide:text-[min(4.5vw,36px)] compact-slide:py-2">
                    <motion.img
                        src={images.ICONS.CONFIG}
                        alt=""
                        className="h-16 w-16 sm:h-24 sm:w-24 lg:h-24 lg:w-24 2xl:w-40 2xl:h-40 xl:w-30 xl:h-30 compact-slide:size-12"
                        initial={{ rotate: 0 }}
                        animate={isActive ? { rotate: 180 } : { rotate: 0 }}
                        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                    />
                    <span className="text-[#d9d9d9]">{title}</span>
                </h1>
                <p className="mt-3 text-xl leading-snug sm:text-3xl lg:text-4xl xl:text-4xl 2xl:text-5xl compact-slide:text-base">
                    <TypewriterText
                        text={description}
                        active={isActive}
                    />
                </p>
            </motion.div>

            <motion.div className="w-full max-w-4xl xl:max-w-5xl" variants={panels} transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}>
                <span className="mb-3 flex gap-2 flex-row justify-between">
                    <h1 className="text-2xl font-bold sm:text-4xl compact-slide:text-xl">{configLabel}</h1>
                    <code className="min-w-31 w-fit rounded-lg bg-zinc-800/70 px-4 p-1.5 text-center text-sm text-zinc-200 sm:text-lg compact-slide:min-w-0 compact-slide:text-xs">
                        {fileExtension}
                    </code>
                </span>
                <div className="flex w-full flex-col rounded-lg bg-[#2d2b55] text-sm sm:text-lg lg:text-3xl compact-slide:text-[clamp(11px,3.8dvh,16px)]">
                    <CodeWindowDots className="compact-slide:my-2 compact-slide:pt-0" />

                    <code className="px-4 text-white sm:px-6 lg:px-8">
                        <div>
                            <span>{"["}</span>
                            <span className="text-[#b1ff96]">general</span>
                            <span>{"]"}</span>
                        </div>
                        <div>
                            <span className="text-[#ff6892]">level </span>
                            <span>= </span>
                            <span>warning</span>
                        </div>
                        <div>
                            <span>{"["}</span>
                            <span className="text-[#b1ff96]">rules</span>
                            <span>{"]"}</span>
                        </div>
                        <div>
                            <span className="text-[#ff6892]">undefined-var </span>
                            <span>= </span>
                            <span className="text-[#a3ffff]">true</span>
                        </div>
                        <div>
                            <span className="text-[#ff6892]">unused-var </span>
                            <span>= </span>
                            <span className="text-[#a3ffff]">true</span>
                        </div>
                    </code>

                    <div className="mt-4 rounded-b-lg bg-black/20 px-4 py-3 text-white sm:mt-6 sm:px-6 sm:py-4 lg:px-8 compact-slide:mt-2 compact-slide:py-2">
                        <p className="mb-2 text-sm sm:text-xl compact-slide:mb-1 compact-slide:text-sm">{terminalLabel}</p>
                        <code className="block wrap-anywhere text-sm sm:text-lg lg:text-2xl compact-slide:text-[clamp(11px,3.8dvh,14px)]">
                            <TerminalCommand timing={timing}>
                                <span className="text-[#b1ff96]">{lintResult}</span>
                            </TerminalCommand>
                        </code>
                    </div>
                </div>
                </motion.div>
            </motion.div>
    </SlideSection>
  )
}
