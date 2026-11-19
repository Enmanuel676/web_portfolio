import projectPatria from "../assets/images/img-05.webp";
import losPinos from "../assets/images/img-01.webp";
import projectAroundFullstack from "../assets/images/img-03.webp";
import projectLaMar from "../assets/images/project-la_mar.webp";

// Lo que no cambia con el idioma (id, imagen, enlaces, stack) vive en la raíz
// del objeto. Lo que sí cambia va en `text.es` / `text.en`.
export const featuredProject = {
  id: "modal-la-mar-joyeria",
  name: "La Mar Joyería",
  badge: "Full Stack",
  image: projectLaMar,
  imageAlt: "La Mar Joyería",
  link: "https://lamarjoyeria.com",
  modalLink: "https://admin.lamarjoyeria.com",
  tech: [
    "React.js",
    "JavaScript",
    "CSS",
    "Express.js",
    "Node.js",
    "MongoDB",
    "Mongoose",
    "Google Cloud",
    "Nginx",
    "PM2",
    "Certbot",
  ],
  text: {
    es: {
      linkLabel: "Ir a la página ↗",
      modalLinkLabel: "Ver panel de administración ↗",
      objective:
        "Sitio web full stack para una joyería familiar, con un catálogo público y una aplicación independiente para administrar los artículos.",
      how: "Interfaz en React con diseño responsivo y adaptativo, animaciones al desplazarse e imágenes optimizadas para reducir los tiempos de carga en conexiones lentas. El panel permite crear, editar y eliminar artículos, así como recuperarlos de la papelera durante 30 días.",
    },
    en: {
      linkLabel: "Go to the site ↗",
      modalLinkLabel: "View admin dashboard ↗",
      objective:
        "Full-stack website for a family-owned jewelry business, with a public catalog and a separate application for managing items.",
      how: "React interface with responsive and adaptive layouts, scroll animations, and optimized images to reduce load times on slow connections. The dashboard lets administrators create, edit, and delete items, and restore deleted items from the trash within 30 days.",
    },
  },
};

export const projects = [
  {
    id: "modal-lospinos",
    name: "Los Pinos",
    badge: "CSS",
    image: losPinos,
    imageAlt: "Los Pinos",
    link: "https://lospinoshlg.com",
    modalLink: "https://github.com/Enmanuel676/los-pinos_web_project.git",
    tech: ["HTML", "CSS", "JavaScript", "Express.js", "Node.js", "Git"],
    text: {
      es: {
        linkLabel: "Ir a la página ↗",
        modalLinkLabel: "Ver código ↗",
        objective:
          "Sitio Web para promoción de Motel donde Los Pinos y la Naturaleza son los protagonistas",
        how: "Enlaces y Popups intuitivos. Interfaz minimalista y simple para una mejor experiencia de usuario. Acompañado de un diseño web responsivo, adaptado a la mayor cantidad de dispositivos. Este se encuentra alojado en Vercel bajo un dominio personalizado .com",
      },
      en: {
        linkLabel: "Go to the site ↗",
        modalLinkLabel: "View code ↗",
        objective:
          "Promotional website for a motel where the pines and nature take the lead",
        how: "Intuitive links and popups. A minimalist, simple interface for a better user experience, together with a responsive design adapted to as many devices as possible. It is hosted on Vercel under a custom .com domain.",
      },
    },
  },
  {
    id: "modal-around-fullstack",
    name: "Around the USA full stack",
    badge: "Full Stack",
    image: projectAroundFullstack,
    imageAlt: "Around the USA full stack",
    link: "https://projectaround20.chickenkiller.com/signin",
    modalLink: "https://github.com/Enmanuel676/web_project_around_auth.git",
    tech: [
      "React",
      "Node.js",
      "Express.js",
      "JWT",
      "Auth API",
      "REST API",
      "Vite",
      "CSS",
      "MongoDB",
      "PM2",
      "NGINX",
    ],
    text: {
      es: {
        linkLabel: "Ir a la página ↗",
        modalLinkLabel: "Ver código ↗",
        objective:
          "Aplicación web interactiva full stack con registro de usuarios, autenticación segura con JWT, rutas protegidas y gestión en tiempo real de tarjetas de lugares y perfiles.",
        how: "Frontend modular en React 19 + React Router, persistencia de sesión por token JWT en localStorage, popups interactivos y comunicación con dos backends REST API para autenticación y persistencia de contenido.",
      },
      en: {
        linkLabel: "Go to the site ↗",
        modalLinkLabel: "View code ↗",
        objective:
          "Full-stack interactive web application with user registration, secure JWT authentication, protected routes, and real-time management of location cards and profiles.",
        how: "Modular frontend built with React 19 + React Router, JWT session persistence via localStorage, interactive popups, and integration with two REST API backends for auth and card data persistence.",
      },
    },
  },
  {
    id: "modal-task",
    name: "De Patria a Patria",
    badge: "CSS",
    image: projectPatria,
    imageAlt: "De Patria a Patria",
    link: "https://enmanuel676.github.io/web_project_4/",
    tech: ["CSS", "HTML", "Responsive Web Desing (RWD)"],
    text: {
      es: {
        linkLabel: "Ir a la página ↗",
        modalLinkLabel: "Ver Página ↗",
        objective:
          "Galería de arte e historia de ciudades de donde viven colegas de la academia TripleTen (Practicum)",
        how: "UI responsiva + persistencia + UX minimalista.",
      },
      en: {
        linkLabel: "Go to the site ↗",
        modalLinkLabel: "View site ↗",
        objective:
          "Art and history gallery of the cities where classmates from the TripleTen (Practicum) academy live",
        how: "Responsive UI + persistence + minimalist UX.",
      },
    },
  },
];
