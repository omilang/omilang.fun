export function terminalTiming(command: string, { start = 0 }: { start?: number } = {}) {
  const duration = Math.min(command.length * 0.028, 0.65);
  const enter = start + duration;
  return { command, start, duration, enter, run: enter + 0.12 };
}
