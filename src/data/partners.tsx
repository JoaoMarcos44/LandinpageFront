import React, { SVGProps } from "react";

export interface PartnerData {
  id: string;
  name: string;
  Logo: React.FC<SVGProps<SVGSVGElement>>;
  isAnimatedDot?: boolean;
}

export const partnersData: PartnerData[] = [
  {
    id: "bookstore",
    name: "BookStore",
    Logo: (props) => (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" {...props}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 016-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0018 18a8.967 8.967 0 00-6 2.292m0-14.25v14.25" />
      </svg>
    ),
  },
  {
    id: "zantic",
    name: "zantic",
    Logo: (props) => (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" {...props}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 3h18L12 12l9 9H3" />
      </svg>
    ),
  },
  {
    id: "chroma",
    name: "Chroma",
    Logo: (props) => (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" {...props}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M21 16V8a2 2 0 00-1-1.73l-7-4a2 2 0 00-2 0l-7 4A2 2 0 003 8v8a2 2 0 001 1.73l7 4a2 2 0 002 0l7-4A2 2 0 0021 16z" />
      </svg>
    ),
  },
  {
    id: "mercury",
    name: "Mercury",
    Logo: (props) => (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" {...props}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M11.5 21a9.5 9.5 0 100-19 9.5 9.5 0 000 19z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M3.6 9h15.8M3.6 15h15.8" />
      </svg>
    ),
  },
  {
    id: "wing",
    name: "Wing",
    isAnimatedDot: true,
    Logo: (props) => (
      <div className={`flex gap-0.5 ${props.className || ''}`}>
        <span className="w-1.5 h-1.5 rounded-full bg-neutral-500 group-hover:bg-coral transition-colors" />
        <span className="w-1.5 h-1.5 rounded-full bg-neutral-500 group-hover:bg-coral transition-colors" />
        <span className="w-1.5 h-1.5 rounded-full bg-neutral-500 group-hover:bg-coral transition-colors animate-pulse" />
      </div>
    ) as unknown as React.FC<SVGProps<SVGSVGElement>>,
  }
];
