import { Bot, Building2, CircuitBoard, Cog, Code2, Cpu, Factory, FileSpreadsheet, GraduationCap, Languages, ShieldCheck, Sparkles } from "lucide-react";
import { siArduino, siGithub } from "simple-icons";
import type { IconKey } from "@/data/content";

export function BrandSvg({ path, className }: { path: string; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" role="img" aria-hidden="true" className={className}>
      <path d={path} />
    </svg>
  );
}
export const GithubIcon = ({ className }: { className?: string }) => <BrandSvg path={siGithub.path} className={className} />;

export function PopIcon({ k }: { k: IconKey }) {
  const c = "stroke";
  switch (k) {
    case "factory": return <Factory className={c} aria-hidden />;
    case "graduation": return <GraduationCap className={c} aria-hidden />;
    case "building": return <Building2 className={c} aria-hidden />;
    case "cpu": return <Cpu className={c} aria-hidden />;
    case "bot": return <Bot className={c} aria-hidden />;
    case "cog": return <Cog className={c} aria-hidden />;
    case "code": return <Code2 className={c} aria-hidden />;
    case "circuit": return <CircuitBoard className={c} aria-hidden />;
    case "shield": return <ShieldCheck className={c} aria-hidden />;
    case "sheet": return <FileSpreadsheet className={c} aria-hidden />;
    case "languages": return <Languages className={c} aria-hidden />;
    case "sparkles": return <Sparkles className={c} aria-hidden />;
    case "arduino": return <BrandSvg path={siArduino.path} />;
  }
}
