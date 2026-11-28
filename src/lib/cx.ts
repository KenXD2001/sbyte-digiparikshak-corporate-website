/**
 * Tiny class-name joiner.
 *
 * The project deliberately ships zero runtime styling helpers (no
 * `clsx` / `tailwind-merge` dependency) — this covers the one thing every
 * component needs: joining conditional class strings.
 */
export function cx(...classes: Array<string | false | null | undefined>): string {
  return classes.filter(Boolean).join(" ");
}
