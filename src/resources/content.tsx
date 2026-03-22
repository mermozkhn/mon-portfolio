import {
  About,
  Gallery,
  Home,
  Person,
  Social,
  Work,
} from "@/types";
import { Line, Row, Text } from "@once-ui-system/core";

const person: Person = {
  firstName: "Gilles Mermoz",
  lastName: "KANHONOU",
  name: `Gilles Mermoz KANHONOU`,
  role: "Ingénieur Full Stack ",
  avatar: "/images/avatar.jpeg",
  email: "mermozkhn@gmail.com",
  location: "Europe/Paris", // Expecting the IANA time zone identifier, e.g., 'Europe/Vienna'
  languages: ["Anglais", "Français"], // optional: Leave the array empty if you don't want to display languages
};

const social: Social = [
  // Links are automatically displayed.
  // Import new icons in /once-ui/icons.ts
  // Set essentials: true for links you want to show on the about page
  {
    name: "GitHub",
    icon: "github",
    link: "https://github.com/mermozkhn",
    essential: true,
  },
  {
    name: "GitLab",
    icon: "gitlab",
    link: "https://gitlab.com/mermozkhn",
    essential: true,
  },
  {
    name: "LinkedIn",
    icon: "linkedin",
    link: "https://www.linkedin.com/in/mermoz-kanhonou/",
    essential: true,
  },
  {
    name: "Instagram",
    icon: "instagram",
    link: "https://www.instagram.com/oh_thatsmozzy/",
    essential: false,
  },
  {
    name: "Email",
    icon: "email",
    link: `mailto:${person.email}`,
    essential: true,
  },
];

const home: Home = {
  path: "/",
  image: "/images/og/home.jpg",
  label: "Home",
  title: `${person.name}'s Portfolio`,
  description: `Portfolio montrant mes travaux en tant qu'${person.role}`,
  headline: <>Bridges between design and achievement</>,
  featured: {
    display: true,
    title: (
      <Row gap="12" vertical="center">
        <strong className="ml-4">Mozzy's Portfolio</strong>{" "}
        <Line background="brand-alpha-strong" vert height="20" />
        <Text marginRight="4" onBackground="brand-medium">
          Featured work
        </Text>
      </Row>
    ),
    href: "/work/building-once-ui-a-customizable-design-system",
  },
  subline: (
    <>
      Je suis Mermoz, anciennement ingénieur full stack à{" "}
      <Text as="span" size="xl" weight="strong">
        ORANO
      </Text>
      , où j'ai conçu des interfaces utilisateurs ergonomiques et intuitives. En
      dehors de mon temps de travail, je développe mes propres projets.
    </>
  ),
};

const about: About = {
  path: "/about",
  label: "A Propos",
  title: `About – ${person.name}`,
  description: `Meet ${person.name}, ${person.role} from ${person.location}`,
  tableOfContent: {
    display: true,
    subItems: false,
  },
  avatar: {
    display: true,
  },
  calendar: {
    display: true,
    link: "https://cal.com",
  },
  intro: {
    display: true,
    title: "Introduction",
    description: (
      <>
        Mermoz est un ingénieur full stack basé à Paris/Rouen spécialisé en
        développement web/logiciel avec Angular, React, Java Spring Boot,
        C#/.NET et Node.js/Nest.js. Passionné par la transformation des défis
        complexes en solutions de design simples et élégantes, mon travail
        couvre les interfaces numériques typées, les expériences interactives, et la
        convergence du design et de la technologie. Habitué aux environnements critiques 
        à forte exigence de sécurité, de performance et de maintenabilité du code.
      </>
    ),
  },
  work: {
    display: true, // set to false to hide this section
    title: "Experiences Professionnelles",
    experiences: [
      {
        company: "Gbezandji's Store",
        timeframe: "11/2025 - 03/2026",
        role: "Ingénieur Full Stack",
        achievements: [
          <>
            Développement et maintenance dʼapplications web en{" "}
            <Text as="span" weight="strong">
              Angular et TypeScript{" "}
            </Text>
            orientées{" "}
            <Text as="span" weight="strong">
              microservices
            </Text>
            .
          </>,
          <>
            Conception, documentation et déploiement d'
            <Text as="span" weight="strong">
              API REST
            </Text>{" "}
            robustes et sécurisées avec
            <Text as="span" weight="strong">
              {" "}
              Java Spring Boot
            </Text>
            .
          </>,
          <>
            Amélioré la visibilité des services et centralisé les demandes grâce
            à la mise en place dʼune plateforme intuitive.
          </>,
        ],
        images: [],
      },
      {
        company: "ORANO",
        timeframe: "06/2025 - 12/2026",
        role: " Ingénieur Full Stack",
        achievements: [
          <>
            Conception et développement d'une boîte à outils métier en{" "}
            <Text as="span" weight="strong">
              React, TypeScript, Node{" "}
            </Text>
            pour les pilotes de projets nucléaires.
          </>,
          <>
            Implémentation d'une logique métier{" "}
            <Text as="span" weight="strong">
              sécurisée et robuste
            </Text>
            , adaptée aux exigences du
            <Text as="span" weight="strong">
              secteur nucléaire
            </Text>
            .
          </>,
          <>
            Pilotage du cycle de vie complet du projet{" "}
            <Text as="span" weight="strong">
              (analyse, conception, développement, tests unitaires/d'intégration
              et déploiement CI/CD)
            </Text>
            .
          </>,
          <>
            Optimisation de l'accès aux référentiels :{" "}
            <Text as="span" weight="strong">
              +40 % de performance et –15 % de pertes
            </Text>
            .
          </>,
        ],
        images: [
          // optional: leave the array empty if you don't want to display images
          {
            src: "/images/projects/project-01/image001.png",
            alt: "Once UI Project",
            width: 16,
            height: 9,
          },
        ],
      },
      {
        company: "PILINK",
        timeframe: "07/2025 - 10/2025",
        role: "Développeur Full Stack",
        achievements: [
          <>
            Développement et maintenance dʼapplications web en{" "}
            <Text as="span" weight="strong">
              React, Angular et TypeScript{" "}
            </Text>
            orientées{" "}
            <Text as="span" weight="strong">
              microservices
            </Text>
            .
          </>,
          <>
            Conception, documentation et déploiement d'
            <Text as="span" weight="strong">
              API REST
            </Text>{" "}
            robustes et sécurisées avec
            <Text as="span" weight="strong">
              {" "}
              Node.js, TypeScript et Nest.js
            </Text>
            .
          </>,
          <>
            Optimisation ciblée des performances applicatives :{" "}
            <Text as="span" weight="strong">
              +25% de rapidité d'exécution
            </Text>
            et du temps de récupération des données.
          </>,
        ],
        images: [
           {
            src: "/images/projects/project-01/image005.png",
            alt: "Once UI Project",
            width: 16,
            height: 9,
          },
        ],
      },
      {
        company: "OKA PARTNERS SARL",
        timeframe: "07/2021 - 09/2021",
        role: "Développeur Web",
        achievements: [
          <>
            Développement et maintenance de sites et applications web en{" "}
            <Text as="span" weight="strong">
              HTML, CSS, PHP
            </Text>
            .
          </>,
          <>
            Optimisé lʼexpérience utilisateur en analysant, ajustant et
            simplifiant lʼergonomie.
          </>,
        ],
        images: [],
      },
    ],
  },
  studies: {
    display: true, // set to false to hide this section
    title: "Études",
    institutions: [
      {
        name: "ESIGELEC",
        description: (
          <>Diplôme d'ingénieur en Ingénierie des Services du Numérique.</>
        ),
      },
      {
        name: "ETS Global",
        description: <>Certificat TOEIC 840/990.</>,
      },
    ],
  },
  technical: {
    display: true, // set to false to hide this section
    title: "Compétences Techniques",
    skills: [
      {
        title: "Front-end",
        description: (
          <>
            Conception d’interfaces modernes, dynamiques et responsives avec une
            attention particulière à l’UX, aux performances et à la
            maintenabilité du code.
          </>
        ),
        tags: [
          {
            name: "React",
            icon: "react",
          },
          {
            name: "Angular",
            icon: "angular",
          },
          {
            name: "JavaScript",
            icon: "javascript",
          },
          {
            name: "TypeScript",
            icon: "typescript",
          },
          {
            name: "Next.js",
            icon: "nextjs",
          },
          {
            name: "Java EE",
            icon: "java",
          },
        ],
        // optional: leave the array empty if you don't want to display images
        images: [
          {
            src: "/images/projects/project-01/cover-02.jpg",
            alt: "Project image",
            width: 16,
            height: 9,
          },
        ],
      },
      {
        title: "Back-end",
        description: (
          <>
            Développement de services robustes et sécurisés, gestion de la
            logique métier, authentification, traitement des données et
            exposition d’API performantes.
          </>
        ),
        tags: [
          {
            name: "Java",
            icon: "java",
          },
          {
            name: "C#",
            icon: "csharp",
          },
          {
            name: "Node.js",
            icon: "nodejs",
          },
          {
            name: "API REST",
            icon: "api",
          },
          {
            name: "Spring Boot",
            icon: "springboot",
          },
          {
            name: "Nest.js",
            icon: "nestjs",
          },
          {
            name: "Python",
            icon: "python",
          },
        ],
        // optional: leave the array empty if you don't want to display images
        images: [
          {
            src: "/images/projects/project-01/cover-03.jpg",
            alt: "Project image",
            width: 16,
            height: 9,
          },
        ],
      },
      {
        title: "API & Architecture",
        description: (
          <>
            Conception d’API RESTful claires et documentées, mise en place
            d’architectures modulaires et microservices favorisant scalabilité,
            testabilité et évolutivité.
          </>
        ),
        tags: [
          {
            name: "RESTful API",
            icon: "api",
          },
          {
            name: ".NET",
            icon: "dotnet",
          },
          {
            name: "Microservices",
            icon: "microservices",
          },
          {
            name: "Architecture modulaire",
            icon: "architecture",
          },
        ],
      },
      {
        title: "DevOps & CI/CD",
        description: (
          <>
            Automatisation des workflows, gestion des environnements,
            conteneurisation et intégration continue pour fluidifier le cycle de
            développement et de déploiement.
          </>
        ),
        tags: [
          {
            name: "Cloud",
            icon: "cloud",
          },
          {
            name: "Jenkins",
            icon: "jenkins",
          },
          {
            name: "Kubernetes",
            icon: "kubernetes",
          },
          {
            name: "Docker",
            icon: "docker",
          },
          {
            name: "SonarQube",
            icon: "sonarqube",
          },
          {
            name: "CircleCI",
            icon: "circleci",
          },
          {
            name: "Jira",
            icon: "jira",
          },
          {
            name: "CI/CD",
            icon: "cicd",
          },
          {
            name: "Postman",
            icon: "postman",
          },
          {
            name: "Trello",
            icon: "trello",
          },
        ],
      },
      {
        title: "Base de données",
        description: (
          <>
            Modélisation, optimisation des requêtes et gestion de bases
            relationnelles avec une attention particulière à la performance et à
            l’intégrité des données.
          </>
        ),
        tags: [
          {
            name: "PostgreSQL",
            icon: "postgresql",
          },
          {
            name: "MySQL",
            icon: "mysql",
          },
          {
            name: "JPA",
            icon: "hibernate", // JPA via Hibernate
          },
          {
            name: "Hibernate",
            icon: "hibernate",
          },
        ],
      },
      {
        title: "Tests & Qualité",
        description: (
          <>
            Mise en place de tests unitaires et d’intégration, validation des
            flux métier et participation active aux revues de code pour garantir
            qualité et fiabilité.
          </>
        ),
        tags: [
          {
            name: "SonarQube",
            icon: "sonarqube",
          },
          {
            name: "JUnit",
            icon: "junit",
          },
          {
            name: "Revue de code",
            icon: "codeReview",
          },
        ],
      },
    ],
  },
};

const work: Work = {
  path: "/work",
  label: "Projets",
  title: `Projects – ${person.name}`,
  description: `Design and dev projects by ${person.name}`,
  // Create new project pages by adding a new .mdx file to app/blog/posts
  // All projects will be listed on the /home and /work routes
};



export { person, social, home, about, work };
