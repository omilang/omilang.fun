import { useEffect, useState } from "react";
import { Box, Columns2, Ellipsis, SquareDashed, X } from "lucide-react";
import { motion, useIsPresent, useReducedMotion } from "motion/react";
import { images } from "@/config/images";

const suggestions = {
  directive: ["@import", "@set", "@use"],
  print: ["print", "println", "reprint"],
  system: ["args", "argv", "cwd", "env", "exec"],
};

type Menu = {
  kind: keyof typeof suggestions;
  selected: number;
  detail: string;
  prefix?: string;
};

type Frame = {
  duration: number;
  text: string;
  menu?: Menu;
};

function type(before: string, word: string, after = ""): Frame[] {
  return Array.from(word, (letter, i) => ({
    duration: letter === ":" ? 75 : 40 + (i % 3) * 5,
    text: before + word.slice(0, i + 1) + "|" + after,
  }));
}

const imported = '@import "omi:system" as sys';
const block = imported + "\n\n";
const member = block + "println(sys.|)";
const directive = { kind: "directive", selected: 0, detail: "Omi directive snippet" } as const;
const cwd: Frame = {
  duration: 430, text: member, menu: { kind: "system", selected: 2, detail: "system.cwd()" },
};

// | marks the caret, and [brackets] select a snippet placeholder.
const frames: Frame[] = [
  { duration: 480, text: "|" },
  { duration: 55, text: "@|" },
  { duration: 320, text: "@|", menu: { ...directive, prefix: "@" } },
  { duration: 165, text: "@i|", menu: { ...directive, prefix: "@i" } },
  { duration: 220, text: '@import "[path]|" as alias' },
  ...type('@import "', "omi:system", '" as alias'),
  { duration: 200, text: '@import "omi:system" as [alias]|' },
  ...type('@import "omi:system" as ', "sys"),
  { duration: 90, text: imported + "|" },
  { duration: 60, text: imported + "\n|" },
  { duration: 105, text: block + "|" },
  ...type(block, "pr"),
  { duration: 275, text: block + "pri|", menu: { kind: "print", selected: 0, prefix: "pri", detail: "(value<every>)" } },
  { duration: 320, text: block + "pri|", menu: { kind: "print", selected: 1, prefix: "pri", detail: "(value<every>, …)" } },
  { duration: 240, text: block + "println([value]|)" },
  ...type(block + "println(", "sys", ")"),
  { duration: 55, text: member },
  { duration: 300, text: member, menu: { kind: "system", selected: 0, detail: "system.args()" } },
  { duration: 210, text: member, menu: { kind: "system", selected: 1, detail: "system.argv()" } },
  cwd,
  { duration: 140, text: block + "println(sys.cwd()|)" },
  { duration: 0, text: block + "println(sys.cwd())|" },
];

function Suggestions({ kind, selected, detail, prefix = "" }: Menu) {
  const Icon = kind === "directive" ? SquareDashed : Box;
  return (
    <motion.div
      className="absolute top-[calc(100%+0.25cqw)] w-[57cqw] rounded-[0.9cqw] border border-editor-menu-border bg-editor-menu p-[0.34cqw] shadow-lg"
      style={{ left: kind === "system" ? "12ch" : 0 }}
      initial={{ opacity: 0, y: -3 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.13, ease: "easeOut" }}
    >
      <div className="relative text-[2.57cqw] leading-none">
        <div
          className="absolute inset-x-0 top-0 h-[3.92cqw] rounded-[0.5cqw] bg-editor-menu-selection transition-transform duration-150 ease-out"
          style={{ transform: `translateY(${selected * 100}%)` }}
        />
        {suggestions[kind].filter(name => name.includes(prefix)).map((name, i) => {
          const start = name.indexOf(prefix);
          const chosen = i === selected;
          return (
            <div key={name} className={`relative flex h-[3.92cqw] items-center gap-[1cqw] px-[1cqw] transition-colors ${chosen ? "text-white" : "text-editor-menu-foreground"}`}>
              <Icon className={`size-[2.46cqw] ${chosen ? "text-editor-menu-selected-icon" : "text-editor-menu-icon"}`} />
              <span>
                {name.slice(0, start)}<b className="text-editor-menu-match">{prefix}</b>{name.slice(start + prefix.length)}
              </span>
              {chosen && <span className="ml-auto text-[2cqw] text-editor-menu-detail">{detail}</span>}
            </div>
          );
        })}
      </div>
    </motion.div>
  );
}

function CodeLine({ source }: { source: string }) {
  const line = source.replace("|", "");
  const tokens = line.match(/\[\w+\]|@\w*|\w+|./g) ?? [];
  let inString = false;
  return tokens.map((token, i) => {
    if (token === '"') inString = !inString;
    if (token.startsWith("[")) {
      return <span key={i} className="bg-editor-placeholder text-white outline outline-editor-placeholder-outline">{token.slice(1, -1)}</span>;
    }
    let colorClass;
    if (inString || token === '"') colorClass = "text-editor-string";
    else if (token.startsWith("@") || token === "as") colorClass = "text-editor-keyword";
    else if (token === "println" || token === "cwd") colorClass = "text-editor-function";
    else if (token === "(" || token === ")") {
      const inner = tokens[i - 1] === "cwd" || tokens[i - 1] === "(";
      colorClass = inner ? "text-editor-inner-parenthesis" : "text-editor-parenthesis";
    }
    else if (token.match(/^\w/)) colorClass = line.startsWith("@") ? "text-editor-import-alias" : "text-editor-identifier";
    return <span key={i} className={colorClass}>{token}</span>;
  });
}

export default function VSCodeEditor() {
  const active = useIsPresent();
  const reducedMotion = useReducedMotion();
  const [index, setIndex] = useState(0);
  const frame = reducedMotion ? cwd : frames[index];
  const finished = index === frames.length - 1;

  useEffect(() => {
    if (!active || reducedMotion || finished) return;
    const timer = setTimeout(() => setIndex(index + 1), frame.duration);
    return () => clearTimeout(timer);
  }, [active, reducedMotion, index, finished, frame.duration]);

  return (
    <div role="img" aria-label="OMI autocomplete in main.omi inserts @import, println and sys.cwd()" className="@container w-full">
      <div className="aspect-[896/406] overflow-hidden rounded-[1.55cqw] bg-editor-panel font-sans text-[2.1cqw] text-editor-foreground">
        <div className="flex h-[5.9cqw] items-center bg-editor-tab-bar pr-[2.45cqw]">
          <div className="mr-auto flex h-full items-center gap-[1cqw] border-t-[0.24cqw] border-editor-tab-indicator bg-editor-active-tab px-[2cqw] text-editor-file-status">
            <img className="size-[2.35cqw]" src={images.ICON} alt="" />
            main.omi <span className="ml-[0.45cqw] text-[0.87em]">U</span>
            <span className="grid size-[2cqw] place-items-center text-editor-tab-icon">
              {frame.text === "|" ? <X className="size-full"/> : <span className="size-[1.35cqw] rounded-full bg-current"/>}
            </span>
          </div>
          <Columns2 className="mr-[2cqw] size-[2.5cqw]"/>
          <Ellipsis className="size-[2.8cqw]"/>
        </div>
        <div className="flex h-[4.65cqw] items-center gap-[1cqw] pl-[2cqw] text-[2.02cqw] text-editor-breadcrumb">
          <img className="size-[2.2cqw]" src={images.ICON} alt="" />main.omi
        </div>
        {frame.text.split("\n").map((source, i) => {
          const column = source.replace(/[[\]]/g, "").indexOf("|");
          const current = column >= 0;
          return (
            <div className="flex h-[4.08cqw] font-mono text-[2.9cqw] leading-[4.08cqw] whitespace-pre" key={i}>
              <span className={`w-[9.6cqw] pr-[3.1cqw] text-right ${current ? "text-editor-active-line-number" : "text-editor-line-number"}`}>{i + 1}</span>
              <div className={`relative flex-1 ${current ? "bg-editor-active-line" : ""}`}>
                <CodeLine source={source} />
                {current && (
                  <motion.span
                    className="absolute top-[0.3cqw] h-[3.46cqw] w-[0.28cqw] bg-editor-caret motion-safe:transition-[left] motion-safe:duration-[45ms]"
                    style={{ left: `${column}ch` }}
                    animate={finished && !reducedMotion ? { opacity: [1, 1, 0, 0, 1] } : undefined}
                    transition={{ duration: 1, times: [0, 0.43, 0.5, 0.93, 1], repeat: Infinity }}
                  />
                )}
                {current && frame.menu && <Suggestions {...frame.menu} />}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
