import { useContext, type ReactNode } from "react";
import TerminalCommand from "./terminal-command";
import { terminalTiming } from "./terminal-timing";
import { motion, useReducedMotion } from "motion/react";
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
          .omi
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

const fmt = terminalTiming("omi fmt main.omi");
const formatDuration = 0.4;

function Space({ count = 1 }: { count?: number }) {
  return (
    <motion.span
      className="inline-block overflow-clip align-bottom"
      variants={{
        hidden: { width: "0ch" },
        show: { width: `${count}ch`, transition: { delay: fmt.run, duration: formatDuration, ease } },
      }}
    >
      {" ".repeat(count)}
    </motion.span>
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
      terminal={
        <TerminalCommand timing={fmt} outputDelay={formatDuration}>
          <span><span className="text-[#b1ff96]">Formatted: </span>main.omi</span>
          <span className="block whitespace-normal sm:text-[0.9em]">
            Summary: <span className="whitespace-nowrap text-[#b1ff96]">1 formatted</span>,{" "}
            <span className="whitespace-nowrap text-[#a3ffff]">0 unchanged</span>,{" "}
            <span className="whitespace-nowrap text-[#b1ff96]">0 failed</span>
          </span>
        </TerminalCommand>
      }
    />
  );
}

const build = terminalTiming("omi build main.omi -o mytool");
const linux = terminalTiming("./mytool", build.run + 0.2);
const windows = terminalTiming(".\\mytool.exe", linux.run + 0.35);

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
          <TerminalCommand timing={build} />
          <span className="mt-1 block">
            <TerminalCommand timing={linux} label="Linux">
              <span className="text-[#b1ff96]">Hello from Omi!</span>
            </TerminalCommand>
            <span className="my-1.5 block border-t border-white/20 compact-slide:my-1" />
            <TerminalCommand timing={windows} prompt="PS> " label="Windows">
              <span className="text-[#b1ff96]">Hello from Omi!</span>
            </TerminalCommand>
          </span>
        </>
      }
    />
  );
}
