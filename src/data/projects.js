import { DiReact, DiPython, DiJavascript1 } from "react-icons/di";
import { SiTsnode, SiGithub } from "react-icons/si";

export const projects = [
  {
    id: 1,
    title: "Project NEXA",
    category: "Web Dev",
    description: "UTBK-SNBT simulation & analysis using React.js and Laravel.",
    image: "https://via.placeholder.com/300x200?text=NEXA+App",
    icons: [<DiReact key="react" />, <SiTsnode key="node" />],
  },
  {
    id: 2,
    title: "Smart Eco-Light Trap",
    category: "IoT",
    description: "IoT-based insect pest trap using microcontrollers and sensors.",
    image: "https://via.placeholder.com/300x200?text=IoT+Light+Trap",
    icons: [],
  },
  {
    id: 3,
    title: "Gunung Ciremai Website",
    category: "Web Dev",
    description: "Tourism platform for the Mount Ciremai region, Kuningan.",
    image: "https://via.placeholder.com/300x200?text=Gunung+Ciremai",
    icons: [<DiReact key="react" />, <SiGithub key="github" />],
  },
  {
    id: 4,
    title: "Project IoT",
    category: "Data Science",
    description: "Diabetes prediction & sentiment analysis implementation.",
    image: "https://via.placeholder.com/300x200?text=Data+Science+Project",
    icons: [<DiJavascript1 key="js" />, <DiPython key="python" />],
  },
];