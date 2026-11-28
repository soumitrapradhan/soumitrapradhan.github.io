// status: "Planned" | "In Progress" | "Completed"   – keep this honest!
// image: optional thumbnail, e.g. "/projects/phishing.png" (file in client/public/projects)
// repo / demo: leave "" until you have real links.
export const projects = [
  {
    name: "Password Strength Checker",
    description:
      "Developed a cybersecurity web application for real-time password strength assessment, entropy analysis, and security recommendations, featuring cryptographically secure password generation and client-side processing to enhance password security awareness.",
    tech: ["HTML5", "CSS3", "JavaScript", "Web Crypto API", "Python"],
    image: "/projects/password.png",
    repo: "https://github.com/soumitrapradhan/securepass",
    demo: "https://securepass-wheat.vercel.app/",
  },
  {
    name: "URL Phishing Detector",
    description:
      "A cybersecurity project designed to analyze URLs and identify suspicious patterns and potential phishing indicators.",
    tech: [""],
    status: "In progress",
    image: "",
    repo: "",
    demo: "",
  },
  
  
  {
    name: "APKSentinel AI",
    description:
      "An Android application security analysis platform designed to examine APK files and identify suspicious characteristics and potential security risks.",
    tech: [""], //"Python", "APK Analysis"..etc
    status: "In Progress",
    image: "",
    repo: "",
    demo: "",
  },
];
