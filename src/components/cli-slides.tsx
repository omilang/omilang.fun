import { useContext, type ReactNode } from "react";
import { CornerDownLeft } from "lucide-react";
import { motion, steps, useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";
import CodeWindowDots from "./code-window-dots";
import SlideSection from "./slider/slide-section";
import { SliderContext } from "./slider/slider-context";
import TypewriterText from "./slider/typewriter-text";

const ease = [0.22, 1, 0.36, 1] as const;

const commands = {
  Fmt: {
    index: 5,
    background: "bg-[#16B1B6]",
    accent: "text-[#16B1B6]",
    badge: "bg-[#086a70] text-teal-100",
    icon: "/icons/fmt.svg",
    description: "Omi handles spacing and indentation. Use --check to list unformatted files.",
    heading: { opacity: 0, x: 26, y: 12, scale: 0.985, filter: "blur(4px)" },
    example: { opacity: 0, x: -26, y: 10, rotate: -1.2, filter: "blur(6px)" },
  },
  Build: {
    index: 6,
    background: "bg-[#F56B60]",
    accent: "text-[#F56B60]",
    badge: "bg-[#a73e37] text-red-100",
    icon: "/icons/build.svg",
    description: "Planned for Omi 2.0. Build a single executable that runs without installing Omi or Python.",
    heading: { opacity: 0, y: 26, scale: 0.97, filter: "blur(6px)" },
    example: { opacity: 0, x: 26, y: 8, rotate: 0.8, filter: "blur(4px)" },
  },
};

interface CommandSlideProps {
  title: keyof typeof commands;
  source: ReactNode;
  terminal: ReactNode;
}

function CommandSlide({ title, source, terminal }: CommandSlideProps) {
  const { currentSlide } = useContext(SliderContext);
  const reducedMotion = useReducedMotion();
  const command = commands[title];
  const active = currentSlide === command.index;
  const exampleFirst = title === "Fmt";

  const heading = (
    <motion.div
      className={cn("w-full min-w-0 max-w-3xl lg:max-w-4xl", exampleFirst && "lg:text-right compact-slide:text-right")}
      variants={{
        hidden: command.heading,
        show: { opacity: 1, x: 0, y: 0, scale: 1, filter: "blur(0px)" },
      }}
      transition={{ duration: exampleFirst ? 0.44 : 0.48, ease }}
    >
      <h1 className={cn(
        "flex items-center gap-3 rounded-lg bg-[#2d2b55] px-4 py-3 text-4xl sm:text-7xl lg:py-6 lg:text-6xl xl:text-[5rem] 2xl:text-[8rem] compact-slide:py-2 compact-slide:text-4xl",
        command.accent,
        exampleFirst && "lg:justify-end compact-slide:justify-end",
      )}>
        <img src={command.icon} alt="" className="size-12 sm:size-24 xl:size-30 2xl:size-40 compact-slide:size-12" />
        <span>{title}</span>
      </h1>
      <p className="mt-2 hyphens-none text-lg leading-snug sm:mt-3 sm:text-3xl lg:text-4xl 2xl:text-5xl compact-slide:text-base">
        {reducedMotion ? command.description : <TypewriterText text={command.description} active={active} />}
      </p>
    </motion.div>
  );

  const example = (
    <motion.div
      className={cn("w-full min-w-0 max-w-4xl xl:max-w-5xl", exampleFirst && "max-lg:order-last compact-slide:order-none")}
      variants={{
        hidden: command.example,
        show: { opacity: 1, x: 0, y: 0, rotate: 0, filter: "blur(0px)" },
      }}
      transition={{ duration: exampleFirst ? 0.5 : 0.44, ease }}
    >
      <div className="mb-3 flex items-center justify-between gap-2">
        <h2 className="text-2xl font-bold sm:text-4xl compact-slide:text-xl">Example</h2>
        <code className={cn("rounded-lg px-4 py-1.5 text-center text-sm sm:min-w-36 sm:text-lg compact-slide:min-w-0 compact-slide:px-2 compact-slide:text-xs", command.badge)}>
          main.omi
        </code>
      </div>
      <div className="flex flex-col rounded-lg bg-[#2d2b55] text-sm text-white sm:text-lg lg:text-2xl xl:text-3xl compact-slide:text-[clamp(11px,1.9vw,16px)]">
        <CodeWindowDots className="compact-slide:my-2 compact-slide:px-3 compact-slide:pt-0" />
        <code className="block whitespace-pre px-4 sm:px-6 lg:px-8 compact-slide:px-3">{source}</code>
        <div className="mt-3 rounded-b-lg bg-black/20 px-4 py-2 sm:mt-4 sm:px-6 sm:py-3 lg:px-8 compact-slide:mt-2 compact-slide:px-3 compact-slide:py-2">
          <p className="mb-1 text-sm sm:text-xl compact-slide:text-sm">Terminal</p>
          <code className="block whitespace-pre-wrap text-xs sm:text-lg lg:text-xl xl:text-2xl compact-slide:text-[clamp(11px,1.7vw,14px)]">{terminal}</code>
        </div>
      </div>
    </motion.div>
  );

  return (
    <SlideSection index={command.index} className={command.background}>
      <motion.div
        className="cli-slide flex h-dvh flex-col items-center justify-center gap-5 px-4 sm:gap-10 sm:px-8 lg:flex-row lg:justify-between lg:px-12 compact-slide:flex-row compact-slide:gap-4 compact-slide:px-4"
        initial={false}
        animate={(active || reducedMotion) ? "show" : "hidden"}
        transition={{ staggerChildren: exampleFirst ? 0.12 : 0.13 }}
      >
        {exampleFirst ? example : heading}
        {exampleFirst ? heading : example}
      </motion.div>
    </SlideSection>
  );
}

const fmtCommand = "omi fmt main.omi";
const typingStart = 0.55;
const typingDuration = fmtCommand.length * 0.075;
const enterStart = typingStart + typingDuration + 0.12;
const formatStart = enterStart + 0.35;
const formatDuration = 0.4;

function Space({ count = 1 }: { count?: number }) {
  return (
    <motion.span
      className="inline-block overflow-clip align-bottom"
      variants={{
        hidden: { width: "0ch" },
        show: { width: `${count}ch`, transition: { delay: formatStart, duration: formatDuration, ease } },
      }}
    >
      {" ".repeat(count)}
    </motion.span>
  );
}

function FormatTerminal() {
  return (
    <>
      <span className="flex items-center whitespace-pre">
        <span className="text-[#a3ffff]">$ </span>
        <motion.span
          className="overflow-clip"
          variants={{
            hidden: { width: "0ch" },
            show: {
              width: `${fmtCommand.length}ch`,
              transition: { delay: typingStart, duration: typingDuration, ease: steps(fmtCommand.length) },
            },
          }}
        >
          <span className="text-[#a3ffff]">{fmtCommand.slice(0, 3)}</span>{fmtCommand.slice(3)}
        </motion.span>
        <motion.span
          aria-hidden="true"
          className="h-[1em] w-0.5 bg-[#a3ffff]"
          variants={{
            hidden: { opacity: 1 },
            show: { opacity: 0, transition: { delay: enterStart, duration: 0.05 } },
          }}
        />
        <motion.span
          aria-hidden="true"
          className="ml-2 rounded border border-white/40 bg-white/10 px-1 text-[#a3ffff]"
          variants={{
            hidden: { opacity: 0 },
            show: {
              opacity: [0, 1, 1, 0],
              scale: [1, 1, 0.8, 1],
              y: [0, 0, 2, 0],
              transition: { delay: enterStart, duration: formatStart - enterStart },
            },
          }}
        >
          <CornerDownLeft className="size-[1em]" />
        </motion.span>
      </span>
      <motion.span
        className="block"
        variants={{
          hidden: { opacity: 0 },
          show: { opacity: 1, transition: { delay: formatStart + formatDuration, duration: 0.16 } },
        }}
      >
        <span className="text-[#b1ff96]">Formatted: </span>main.omi
        <span className="block whitespace-normal sm:text-[0.9em]">
          Summary: <span className="whitespace-nowrap text-[#b1ff96]">1 formatted</span>,{" "}
          <span className="whitespace-nowrap text-[#a3ffff]">0 unchanged</span>,{" "}
          <span className="whitespace-nowrap text-[#b1ff96]">0 failed</span>
        </span>
      </motion.span>
    </>
  );
}

export function Fmt() {
  return (
    <CommandSlide
      title="Fmt"
      source={
        <>
          <span className="text-[#b1ff96]">func </span>
          <span className="text-[#a3ffff]">square</span>(<span className="text-[#a3ffff]">n</span>:<Space />
          <span className="text-[#a3ffff]">int</span>):<Space />
          <span className="text-[#a3ffff]">int</span>{"\n"}
          <Space count={4} /><span className="text-[#b1ff96]">return </span>
          <span className="text-[#a3ffff]">n</span><Space />*<Space /><span className="text-[#a3ffff]">n</span>{"\n"}
          <span className="text-[#b1ff96]">end</span>{"\n"}
          <span className="text-[#a3ffff]">println</span>(<span className="text-[#a3ffff]">square</span>(<span className="text-[#ff6892]">5</span>))
        </>
      }
      terminal={<FormatTerminal />}
    />
  );
}

function RunExample({ platform }: { platform: "Linux" | "Windows" }) {
  const linux = platform === "Linux";

  return (
    <span className="flex items-center justify-between gap-2">
      <span>
        <span className="text-[#a3ffff]">{linux ? "$ " : "PS> "}</span>
        {linux ? "./mytool" : ".\\mytool.exe"}
        <span className="block text-[#b1ff96]">Hello from Omi!</span>
      </span>
      <span className="flex items-center gap-1.5 text-[0.85em] text-white/80">
        <img src={`/icons/${platform.toLowerCase()}.svg`} alt="" className="size-[1.4em]" />
        {platform}
      </span>
    </span>
  );
}

export function Build() {
  return (
    <CommandSlide
      title="Build"
      source={
        <>
          <span className="text-[#a3ffff]">println</span>(<span className="text-[#b1ff96]">"Hello from Omi!"</span>)
        </>
      }
      terminal={
        <>
          <span className="text-[#a3ffff]">$ omi </span>build main.omi <span className="text-[#ff6892]">-o</span> mytool
          <span className="mt-1 block">
            <RunExample platform="Linux" />
            <span className="my-1.5 block border-t border-white/20 compact-slide:my-1" />
            <RunExample platform="Windows" />
          </span>
        </>
      }
    />
  );
}
