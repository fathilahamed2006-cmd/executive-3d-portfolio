import {
  Atom, Boxes, Box, Braces, Brain, Brush, Code2, Coffee, Compass, Database, FileCode2, Figma, Film,
  GitBranch, Github, Globe, Hexagon, Image as ImageIcon, Layers, Layout, Package, Palette, PenTool,
  Server, Shield, Sparkles, Terminal, Wrench, type LucideIcon,
} from 'lucide-react';
import type { IconKey } from '../../types';

const map: Record<IconKey, LucideIcon> = {
  Atom, Boxes, Box, Braces, Brain, Brush, Code2, Coffee, Compass, Database, FileCode2, Figma, Film,
  GitBranch, Github, Globe, Hexagon, Image: ImageIcon, Layers, Layout, Package, Palette, PenTool,
  Server, Shield, Sparkles, Terminal, Wrench,
};

export function SkillIcon({ name, size = 22 }: { name: IconKey; size?: number }) {
  const Icon = map[name];
  return <Icon size={size} strokeWidth={1.6} aria-hidden="true" />;
}
