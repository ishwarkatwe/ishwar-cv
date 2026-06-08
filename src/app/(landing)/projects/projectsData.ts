export interface Project {
  title: string;
  description: string;
  link: string;
  image?: string;
  tags?: string[];
}

const projects: Project[] = [
  {
    title: "Tanklytic",
    description:
      "An AI-powered Shark Tank data analytics platform. Connect to 2500+ pitches across India, USA, and Australia, ask questions in plain English, and get instant insights on deals, valuations, and shark investment patterns.",
    link: "https://tanklytic.com",
    tags: ["Next.js", "AI", "Data Analytics"],
  },
];

export default projects;
