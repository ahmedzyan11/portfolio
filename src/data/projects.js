import freshcard from "../assets/projects/freshcart.png";
import weather from "../assets/projects/weather.PNG";
import headphones from "../assets/projects/headphones.png";
import coffe from "../assets/projects/coffe.png";
import kusina from "../assets/projects/kusina.PNG";
import todo from "../assets/projects/todo.PNG";

const projects = [
  {
    id: 1,
    title: "E-commerce APP",
    category: "React",
    image: freshcard,
    description:
      "Responsive e-commerce application with authentication and shopping cart.",
    technologies: ["React", "Bootstrap", "Context API", "API"],
    github: "https://github.com/ahmedzyan11/E-commerce-APP",
    live: "https://e-commerce-app-zeta-mauve.vercel.app/",
  },
  {
    id: 2,
    title: "Weather-app",
    category: "React",
    image: weather,
    description: "Weather forecast application using external weather API.",
    technologies: ["React", "API"],
    github: "https://github.com/ahmedzyan11/Weather-app",
    live: "https://weather-app-three-pi-80.vercel.app/",
  },
  {
    id: 3,
    title: "Todo-List",
    category: "React",
    image: todo,
    description: "Task management app with add, edit, and delete functionality.",
    technologies: ["React", "Context API"],
    github: "https://github.com/ahmedzyan11/Todo-List",
    live: "https://todo-list-jade-psi-84.vercel.app/",
  },
  {
    id: 4,
    title: "Pulse — Premium Wireless Headphones",
    category: "HTML/CSS/JS",
    image: headphones,
    description: "Modern landing page with smooth animations.",
    technologies: ["HTML", "CSS", "JavaScript"],
    github: "https://github.com/ahmedzyan11/Pulse-Premium-Wireless-Headphones",
    live: "https://pulse-premium-wireless-headphones.vercel.app/",
  },
  {
    id: 5,
    title: "Veloura Coffee",
    category: "HTML/CSS/JS",
    image: coffe,
    description: "Elegant coffee brand landing page with rich visual storytelling.",
    technologies: ["HTML", "CSS", "JavaScript"],
    github: "https://github.com/ahmedzyan11/Veloura-Coffee-",
    live: "https://veloura-coffee.vercel.app/",
  },
  {
    id: 6,
    title: "Kusina Master",
    category: "Bootstrap",
    image: kusina,
    description: "Restaurant/recipe website built with Bootstrap components.",
    technologies: ["HTML", "Bootstrap", "JavaScript"],
    github: "https://github.com/ahmedzyan11/kusina-master",
    live: "https://kusina-master-alpha.vercel.app/",
  },
];

export default projects;