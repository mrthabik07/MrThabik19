import * as React from "react";
const mk = (tag: string) => ({ children, initial, animate, exit, transition, whileHover, whileTap, ...rest }: any) => React.createElement(tag, rest, children);
export const motion: any = new Proxy({}, { get: (_t, tag: string) => mk(tag) });
export const AnimatePresence = ({ children }: any) => <>{children}</>;
