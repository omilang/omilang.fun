export function terminalTiming(command: string, start = 0.55) {
  const duration = Math.min(command.length * 0.075, 1.5);
  const enter = start + duration + 0.12;
  return { command, start, duration, enter, run: enter + 0.35 };
}
