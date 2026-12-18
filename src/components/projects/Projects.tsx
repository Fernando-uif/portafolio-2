"use client";

import { useRef } from "react";

import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";

import { projects } from "@/data/projects/projects";
import ContactMe from "../contact/ContactMe";
import SingleProject from "./SingleProject";

import projectStyles from "@/sass/projects/projects.module.scss";

gsap.registerPlugin(useGSAP);

const Projects = () => {
  const container = useRef<HTMLDivElement>(null);
  
  useGSAP(
    () => {
      gsap.registerPlugin(ScrollTrigger);
      if (!container.current) return;

      const projects: HTMLDivElement[] = gsap.utils.toArray(
        container.current.children,
      );

      projects.forEach((project) => {
        gsap.fromTo(
          project,
          {
            autoAlpha: 0,
          },
          {
            autoAlpha: 1,
            duration: 1.5,
            scrollTrigger: {
              trigger: project,
              start: "top center",
            },
          },
        );
      });
    },
    { scope: container },
  );
  return (
    <section className={`${projectStyles["project"]}`}>
      <div className={`${projectStyles["project__wrapperTitle"]}`}>
        <h2 className={`${projectStyles["project__title"]}`}>Projects</h2>
        <ContactMe
          name="contact me"
          url="https://www.linkedin.com/in/fernando-sosa-fst/"
        />
      </div>
      <div
        ref={container}
        className={`${projectStyles["project__wrapperProjects"]}`}
      >
        {projects.map((project) => {
          return <SingleProject key={project.id} {...project} />;
        })}
      </div>
    </section>
  );
};

export default Projects;
