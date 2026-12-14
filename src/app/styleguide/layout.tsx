import type { Metadata } from "next";
import { Inter, JetBrains_Mono, Source_Serif_4 } from "next/font/google";
import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import "@/styles/variants.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const serif = Source_Serif_4({ subsets: ["latin"], variable: "--font-source-serif" });
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-jetbrains" });

export const metadata: Metadata = { title: "Styleguide" };

export default function StyleguideLayout({ children }: LayoutProps<"/styleguide">) {
  return (
    <div className={`${inter.variable} ${serif.variable} ${mono.variable} flex flex-1 flex-col`}>
      <TooltipProvider delayDuration={200}>{children}</TooltipProvider>
      <Toaster />
    </div>
  );
}
