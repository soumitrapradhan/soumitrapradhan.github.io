// status: "Planned" | "In Progress" | "Completed"   – keep this honest!
// image: optional thumbnail, e.g. "/projects/phishing.png" (file in client/public/projects)
// repo / demo: leave "" until you have real links.
export const projects = [
  {
    name: "Password Strength Checker",
    description:
      "A tool designed to evaluate password strength and provide useful password security recommendations.",
    tech:["HTML5"],["CSS3"],["JavaScript"],["Web Crypto API"], ["Python"],
    image: "/projects/password.png",
    repo: "https://github.com/soumitrapradhan/securepass",
    demo: "https://securepass-wheat.vercel.app/",
  },
  {
    name: "URL Phishing Detector",
    description:
      "A cybersecurity project designed to analyze URLs and identify suspicious patterns and potential phishing indicators.",
    tech: ["Python"],
    status: "In progress",
    image: "",
    repo: "",
    demo: "",
  },
  
  
  {
    name: "APKSentinel AI",
    description:
      "An Android application security analysis platform designed to examine APK files and identify suspicious characteristics and potential security risks.",
    tech: ["Python", "APK Analysis"],
    status: "In Progress",
    image: "",
    repo: "",
    demo: "",
  },
];
