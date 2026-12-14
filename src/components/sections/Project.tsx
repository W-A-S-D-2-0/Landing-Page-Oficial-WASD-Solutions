"use client";

import { useState } from "react";
import Image from "next/image";
import { projects, projectsSection, serviceIcons } from "@/data/content";
import { chat } from "@/data/chat";
import { chatLink } from "@/lib/chat";
import { ArrowRight, ArrowUpRight, LineIcon } from "@/components/ui/Icons";
import styles from "./Project.module.css";

/**
 * Proyectos: un bloque petróleo profundo con capturas de las webs publicadas
 * y lo que contiene cada una. Las pestañas cambian de proyecto sin recargar;
 * el contenido que cambia no usa data-reveal (el observador solo mira lo que
 * existe al cargar).
 */
export function Project() {
  const [index, setIndex] = useState(0);
  const project = projects[index];

  return (
    <section id="proyectos" className={`section ${styles.band} on-deep`} aria-labelledby="proyectos-title">
      <span className={styles.blade} aria-hidden="true" />
      <div className="container">
        <h2 id="proyectos-title" className="sr-only">
          {projectsSection.title}
        </h2>

        <div className={styles.tabs} role="group" aria-label={projectsSection.tabsLabel} data-reveal="">
          {projects.map((item, i) => (
            <button key={item.id} type="button" className={styles.tab} aria-pressed={i === index} onClick={() => setIndex(i)}>
              {item.name}
            </button>
          ))}
        </div>

        <div key={project.id} className={styles.layout}>
          <div className={styles.info}>
            <p className={styles.label}>
              {project.label}
              {project.context && <span>{project.context}</span>}
            </p>
            <h3 className={`section-title ${styles.title}`}>{project.name}</h3>
            <p className={styles.intro}>{project.intro}</p>

            <ul className={styles.items}>
              {project.items.map((item) => (
                <li key={item.key}>
                  <span className={styles.cap}>
                    <LineIcon name={serviceIcons[item.key]} size={24} />
                  </span>
                  <div>
                    <h4>{item.title}</h4>
                    <p>{item.text}</p>
                  </div>
                </li>
              ))}
            </ul>

            <div className={styles.actions}>
              <a
                {...chatLink({ say: chat.say.project(project.name), answers: { reference: project.name } }, { type: "project", projectName: project.name })}
                className="btn btn-primary"
                data-track="chat_open"
                data-track-label={`proyecto-${project.id}`}
              >
                {projectsSection.cta}
                <ArrowRight size={17} />
                <span className="sr-only">{chat.opens}</span>
              </a>
              <a href={project.url} target="_blank" rel="noopener noreferrer" className={`btn ${styles.visit}`}>
                {projectsSection.urlLabel}
                <ArrowUpRight size={16} />
                <span className="sr-only">(se abre en otra pestaña)</span>
              </a>
            </div>
          </div>

          <figure className={styles.visual}>
            <div className={styles.browser}>
              <div className={styles.browserBar} aria-hidden="true">
                <i />
                <i />
                <i />
                <span>{project.images.domain}</span>
              </div>
              <Image
                src={project.images.desktop.src}
                alt={project.images.desktop.alt}
                width={1440}
                height={900}
                sizes="(max-width: 1060px) 100vw, 700px"
                className={styles.shot}
              />
            </div>
            <div className={styles.phone}>
              <Image
                src={project.images.mobile.src}
                alt={project.images.mobile.alt}
                width={390}
                height={844}
                sizes="170px"
                className={styles.phoneShot}
              />
            </div>
            {project.client && <figcaption className="sr-only">{project.client}</figcaption>}
          </figure>
        </div>
      </div>
    </section>
  );
}
