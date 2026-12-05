
import { CloudSun, Code, Database, Smartphone } from "lucide-react";

export default function About() {
  const technologies = [
    {
      icon: Code,
      title: "React",
      description: "Used to build reusable interface components and manage application state."
    },
    {
      icon: CloudSun,
      title: "Open-Meteo",
      description: "Provides current weather conditions and daily forecast information."
    },
    {
      icon: Database,
      title: "Axios",
      description: "Handles HTTP requests and retrieves weather information from the API."
    },
    {
      icon: Smartphone,
      title: "Responsive CSS",
      description: "Makes the application accessible on desktop, tablet and mobile screens."
    }
  ];

  return (
    <main className="page-container secondary-page">
      <span className="eyebrow">ABOUT THE PROJECT</span>
      <h1>Understanding Nepal's Weather</h1>

      <p className="about-intro">
        Nepal Weather Explorer is a client-side weather application
        designed to provide useful weather information for selected
        cities across Nepal. It combines live weather data with a
        simple dashboard and an easy navigation experience.
      </p>

      <h2>Technologies Used</h2>

      <div className="technology-grid">
        {technologies.map((tech) => {
          const Icon = tech.icon;

          return (
            <article className="technology-card" key={tech.title}>
              <Icon size={30} />
              <h3>{tech.title}</h3>
              <p>{tech.description}</p>
            </article>
          );
        })}
      </div>

      <div className="about-note">
        <h3>Project Objective</h3>
        <p>
          The main objective is to understand React components,
          client-side routing, API integration, state management,
          responsive design and browser-based data persistence.
        </p>
      </div>
    </main>
  );
}
