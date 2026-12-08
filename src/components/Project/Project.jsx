import React from "react";
import { FaDiagramProject } from "react-icons/fa6";
import "./ProjectCSS.css";
import Projectitem from "./Projectitem";
const SGT = import.meta.env.BASE_URL + "images/projectImages/SGT";
const eCommerceStore =
  import.meta.env.BASE_URL + "images/projectImages/E-commerce-store";
const TripConnect =
  import.meta.env.BASE_URL + "images/projectImages/TripConnect";
const FlowBuilder =
  import.meta.env.BASE_URL + "images/projectImages/Flow-Builder";

const Project = () => {
  const projectData = [
    {
      sourceCodeLink: "https://github.com/Saini-Yogesh/WhatsApp-AI-Chatbot",
      deployedLink: "https://whatsapp-ai-chatbot.vercel.app/",
      name: "WhatsApp AI Chatbot Flow Builder",
      description:
        "Built a drag-and-drop editor for businesses to lay out WhatsApp conversations. Questions and responses can be edited in the flow, and Twilio connects the workflow to WhatsApp.",
      languages:
        "JavaScript | React.js | React Flow | Node.js | Express.js | MongoDB | Mongoose | Twilio API | OpenAI API | APIs | Ngrok | WhatsApp Business API | MERN Stack",
      image: FlowBuilder,
      projectType: "AI-Integrated Full Stack App",
    },
    {
      sourceCodeLink: "https://github.com/Saini-Yogesh/Trip-connect",
      deployedLink: "https://saini-yogesh.github.io/Trip-connect/",
      name: "Trip-connect",
      description:
        "Trip-Connect is a platform that connects solo travelers to share expenses and enhance social interactions. Built with React.js, Node.js, Express.js, and MongoDB, it offers a responsive UI and real-time travel planning features for a seamless experience.",
      languages:
        "React JS | Node.js | Express.js | MongoDB | Mongoose | React Router | JWT | Bcrypt | MERN Stack",
      image: TripConnect,
      projectType: "Real-Time Full Stack Travel App",
    },
    {
      sourceCodeLink:
        "https://github.com/Saini-Yogesh/segment-tree-visualization",
      deployedLink: "https://segment-tree-visualization.vercel.app/",
      name: "Segment Tree Visualizer",
      description:
        "Built an interactive visualizer to make segment tree operations easier to follow. The Next.js app uses D3 to show how different segment tree variants process their data.",
      languages:
        "Next.js | D3.js | JavaScript | HTML | CSS | Segment Tree Algorithm",
      image: SGT,
      projectType: "Advanced DSA Visualizer",
    },
    {
      sourceCodeLink: "https://github.com/Saini-Yogesh/E-Commerce-Store",
      deployedLink: null,
      name: "E-Commerce-Store",
      description:
        "E-Commerce Website is a modern shopping platform built with React, Node.js, Express.js, and MongoDB. It features user authentication, product browsing, shopping cart, secure payments (PayPal/Stripe), and an admin dashboard for managing inventory and orders. With a responsive design and seamless experience, it ensures smooth transactions.",
      languages:
        "React JS | Redux | Redux Toolkit | Node.js | Express.js | MongoDB | Mongoose | React Router | JWT | Bcrypt | Tailwind CSS | MERN Stack",
      image: eCommerceStore,
      projectType: "MERN-Based E-Commerce Platform",
    },
  ];

  return (
    <>
      <div id="Projects" className="projects-section">
        <h2 data-reveal="fade">
          <FaDiagramProject aria-hidden="true" /> Projects
        </h2>
        <div className="projects-container">
          {projectData.map((project, index) => (
            <Projectitem
              key={`${project.name}-${index}`}
              index={index}
              name={project.name}
              description={project.description}
              languages={project.languages}
              image={project.image}
              sourceCodeLink={project.sourceCodeLink}
              deployedLink={project.deployedLink}
              projectType={project.projectType}
            />
          ))}
        </div>
      </div>
    </>
  );
};

export default Project;
