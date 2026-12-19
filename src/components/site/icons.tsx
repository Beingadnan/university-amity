/** Small stroke icons used by the main site. Decorative unless given a label. */
type P = { size?: number; label?: string };
const base = (size: number, label?: string) => ({ width: size, height: size, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round" as const, strokeLinejoin: "round" as const, "aria-hidden": label ? undefined : true, role: label ? "img" : undefined, "aria-label": label });
export const Chevron = ({ size = 16, label }: P) => <svg {...base(size, label)}><path d="m6 9 6 6 6-6" /></svg>;
export const Phone = ({ size = 18, label }: P) => <svg {...base(size, label)}><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2Z" /></svg>;
export const Search = ({ size = 20, label }: P) => <svg {...base(size, label)}><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></svg>;
export const Menu = ({ size = 22, label }: P) => <svg {...base(size, label)}><path d="M4 7h16M4 12h16M4 17h16" /></svg>;
export const Close = ({ size = 18, label }: P) => <svg {...base(size, label)}><path d="M6 6l12 12M18 6 6 18" /></svg>;
export const Plus = ({ size = 16, label }: P) => <svg {...base(size, label)}><path d="M12 5v14M5 12h14" /></svg>;
export const Check = ({ size = 16, label }: P) => <svg {...base(size, label)}><path d="m5 12 5 5 9-10" /></svg>;
export const Whatsapp = ({ size = 18, label }: P) => <svg {...base(size, label)}><path d="M3 21l1.7-5A8.5 8.5 0 1 1 8 19.4L3 21Z" /><path d="M9 9.5c.3 1.6 1.9 3.6 3.9 4.4l1.3-1.1 2 1-.4 1.5c-3 .5-7.2-3.3-7.4-6.4L9.8 8l1 2-1 .9" /></svg>;
