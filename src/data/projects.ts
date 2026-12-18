export type PortfolioProject = {
  number: string;
  name: string;
  subtitle: string;
  stack: string[];
  summary: string;
  features: string[];
  githubUrl?: string;
  liveUrl?: string;
};

export const projects: PortfolioProject[] = [
  {
    number: "01",
    name: "CeylonGuide",
    subtitle: "Local Tour Guide Booking System",
    stack: ["React.js", "Spring Boot", "MySQL", "REST APIs"],
    summary:
      "A full-stack tourism booking platform that connects tourists with local tour guides, providing user management and booking functionality through a React frontend and Spring Boot REST API.",
    features: [
      "Developed registration and authentication functionality for tourists and tour guides.",
      "Implemented role-based user management and profile management features.",
      "Developed booking workflows connecting tourists with local tour guides.",
      "Integrated the React frontend with Spring Boot REST APIs.",
      "Used MySQL to manage application data and relationships.",
    ],

      githubUrl: "https://github.com/HWimalasinghe/CeylonGuide",
  },
  {
    number: "02",
    name: "RideLink",
    subtitle: "Ride-Sharing Platform – Backend Microservices",
    stack: [
      "Java",
      "Spring Boot",
      "Spring Security",
      "REST APIs",
      "Postman",
      "MongoDB",
    ],
    summary:
      "A backend microservices-based ride-sharing platform developed to support passenger and driver account management, ride operations, vehicle management, and fare processing through independent RESTful services.",

    features: [
      "Developed the Account Service using Java and Spring Boot.",
      "Implemented passenger and driver registration, login, and account management functionality.",
      "Implemented role-based access control for different user types.",
      "Designed REST APIs to support account-related operations.",
      "Worked with a team to integrate independently developed microservices.",
      "Documented and tested API endpoints using Swagger/OpenAPI and Postman.",
      "Used Git and GitHub for collaborative development and version control.",
    ],
    githubUrl: "https://github.com/HWimalasinghe/RideLink.git"
  },
  {
    number: "03",
    name: "PharmaCost Pro",
    subtitle: "Pharmaceutical Cost Sheet Management System",
    stack: [
      "React.js",
      "Node.js",
      "Express.js",
      "MySQL",
      "Electron",
    ],
    summary:
      "A pharmaceutical cost management application designed to simplify product costing, raw material management, and cost-sheet preparation for pharmaceutical manufacturing operations.",

    features: [
      "Developed a React-based interface for pharmaceutical cost-sheet management.",
      "Implemented backend functionality using Node.js and Express.js.",
      "Integrated MySQL for storing product, raw material, and costing information.",
      "Designed functionality for raw material register and cost data management.",
      "Developed an Electron desktop application for office-based deployment.",
      "Configured a centralized backend and database to support multiple office computers.",
    ],
  },
  {
    number: "04",
    name: "Online Movie Ticket Reservation System",
    subtitle: "Web-based Movie Booking Application",
    stack: ["Java", "JSP", "Servlets", "MySQL"],
    summary:
      "A web-based application that allows users to explore available movies, view showtimes, and manage movie ticket reservations.",
    features: [
      "Developed server-side functionality using Java Servlets and JSP.",
      "Integrated MySQL for managing movies, customers, showtimes, and ticket reservations.",
      "Implemented database operations to support the movie reservation workflow.",
      "Applied Java web development concepts to build a functional application.",
    ],
    githubUrl:  "https://github.com/HWimalasinghe/Movie-ticket-Booking.git"
  },
];
