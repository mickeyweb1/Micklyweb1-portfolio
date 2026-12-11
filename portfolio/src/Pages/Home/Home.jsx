import { Link } from "react-router-dom";

import {
  FiArrowRight,
  FiArrowUpRight,
  FiGithub,
  FiCode,
  FiLayers,
  FiServer,
  FiCheck,
} from "react-icons/fi";

import { projects } from "../../data/projects";

import TechMarquee from "../../components/TechMarquee/TechMarquee";
import Reveal from "../../components/Reveal/Reveal";

import "./Home.css";


// ==========================================
// FEATURED PROJECTS
// ==========================================

const featuredProjects = projects.filter(
  (project) => project.featured
);


// ==========================================
// CURRENTLY BUILDING
// ==========================================

const currentProject = projects.find(
  (project) => project.status === "In progress"
);


// ==========================================
// WHAT I BUILD
// ==========================================

const services = [
  {
    icon: FiCode,
    number: "01",
    title: "Frontend Development",

   description:
  "I build responsive interfaces that help visitors understand your product, navigate easily and complete important tasks.",
  },

  {
    icon: FiServer,
    number: "02",
    title: "Backend Development",

    description:
  "I develop APIs, authentication systems and database integrations that connect your application and manage its data.",
  },

  {
    icon: FiLayers,
    number: "03",
    title: "Full-stack Applications",

  description:
  "I bring interfaces, server logic and databases together to create complete applications built around real user needs.",
  },
];


// ==========================================
// PROJECT ARTWORK
// ==========================================

function ProjectArtwork({ project }) {
  if (project.image) {
    return (
      <div className="work-card__image">
        <img
          src={project.image}
          alt={`${project.title} project preview`}
          loading="lazy"
        />
      </div>
    );
  }

  return (
    <div
      className={`project-art project-art--${project.visual || "default"}`}
    >
      <div className="project-art__top">
        <span>{project.category}</span>

        <span className="project-art__symbol">
          MW.
        </span>
      </div>

      <div className="project-art__center">

        <span className="project-art__small">
          SELECTED PROJECT
        </span>

        <h3>
          {project.title}
          <span>.</span>
        </h3>

        <p>
          {project.artLabel}
        </p>

      </div>

      <div
        className="project-art__decoration"
        aria-hidden="true"
      />

      <div className="project-art__bottom">
        <span>MICKEYWEB</span>

        <span>01 / 04</span>
      </div>
    </div>
  );
}


// ==========================================
// PROJECT CARD
// ==========================================

function WorkCard({ project, index }) {
  return (
    <Reveal
      as="article"
      className="work-card"
      delay={Math.min(index * 0.12, 0.36)}
    >
    <article className="work-card">

      <Link
        to={`/projects/${project.slug}`}
        className="work-card__visual-link"
        aria-label={`View ${project.title} project details`}
      >
        <ProjectArtwork project={project} />
      </Link>


      <div className="work-card__content">

        <div className="work-card__topline">

          <span className="work-card__category">
            {project.category}
          </span>

          {project.status && (
            <span className="work-card__status">
              {project.status}
            </span>
          )}

        </div>


        <h3 className="work-card__title">
          <Link to={`/projects/${project.slug}`}>
            {project.title}
          </Link>
        </h3>


        <p className="work-card__description">
          {project.description}
        </p>


        <div className="work-card__technologies">

          {project.technologies.slice(0, 5).map((technology) => (
            <span key={technology}>
              {technology}
            </span>
          ))}

        </div>


        <div className="work-card__footer">

          <Link
            to={`/projects/${project.slug}`}
            className="work-card__details"
          >
            View case study

            <FiArrowRight />
          </Link>


          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="work-card__github"
              aria-label={`View ${project.title} source code`}
            >
              <FiGithub />
            </a>
          )}

        </div>

      </div>

    </article>
        </Reveal>
  );
}


// ==========================================
// HOMEPAGE
// ==========================================

export default function Home() {
  return (
    <main className="home">


      {/* ====================================
          HERO SECTION
      ==================================== */}

      <section className="home-hero">

        <div className="home-hero__content">

          <div className="home-hero__eyebrow">

            <span className="home-hero__indicator" />

            <span>
              FULL-STACK DEVELOPER
            </span>

            <span className="home-hero__separator">
              /
            </span>

            <span>
              PRODUCT BUILDER
            </span>

          </div>


          <h1 className="home-hero__title">

            I build software that

            <span>
              solves real problems.
            </span>

          </h1>


         <p className="home-hero__description">
  I'm Kayode Ogunleye, a full-stack developer focused on building
  practical web applications that solve real problems.

  I work across frontend interfaces, backend APIs, databases and
  AI integrations to turn ideas into software people can actually use.

  From education platforms to business management tools, I enjoy
  building technology that makes everyday tasks easier.
</p>


          <div className="home-hero__actions">

            <Link
              to="/projects"
              className="home-btn home-btn--primary"
            >
              Explore my work

              <FiArrowRight />
            </Link>


            <Link
              to="/contact"
              className="home-btn home-btn--secondary"
            >
              Let's talk

              <FiArrowUpRight />
            </Link>

          </div>


          <div className="home-hero__social">

            <a
              href="https://github.com/mickeyweb1"
              target="_blank"
              rel="noopener noreferrer"
            >
              <FiGithub />

              github.com/mickeyweb1

              <FiArrowUpRight />
            </a>

          </div>

        </div>


        {/* DEVELOPER CODE CARD */}

        <div className="developer-card">

          <div className="developer-card__header">

            <div className="developer-card__dots">
              <span />
              <span />
              <span />
            </div>

            <span>
              developer.js
            </span>

            <span className="developer-card__status">
              Online
            </span>

          </div>


          <div className="developer-card__body">

            <p>
              <span className="syntax-purple">const</span>{" "}
              <span className="syntax-blue">developer</span> = {"{"}
            </p>

            <p className="code-indent">
              name:{" "}
              <span className="syntax-green">
                "Kayode Ogunleye"
              </span>,
            </p>

            <p className="code-indent">
              brand:{" "}
              <span className="syntax-green">
                "MickeyWeb"
              </span>,
            </p>

            <p className="code-indent">
              role:{" "}
              <span className="syntax-green">
                "Full-stack Developer"
              </span>,
            </p>

            <p className="code-indent">
              frontend: [
            </p>

            <p className="code-indent-double">
              <span className="syntax-yellow">
                "React",
              </span>
            </p>

            <p className="code-indent-double">
              <span className="syntax-yellow">
                "JavaScript",
              </span>
            </p>

            <p className="code-indent-double">
              <span className="syntax-yellow">
                "CSS"
              </span>
            </p>

            <p className="code-indent">
              ],
            </p>

            <p className="code-indent">
              backend: [
            </p>

            <p className="code-indent-double">
              <span className="syntax-yellow">
                "Node.js",
              </span>
            </p>

            <p className="code-indent-double">
              <span className="syntax-yellow">
                "Express",
              </span>
            </p>

            <p className="code-indent-double">
              <span className="syntax-yellow">
                "MongoDB"
              </span>
            </p>

            <p className="code-indent">
              ],
            </p>

            <p className="code-indent">
              currentlyBuilding:{" "}
              <span className="syntax-green">
                "Noted"
              </span>
            </p>

            <p>
              {"};"}
            </p>

          </div>


          <div className="developer-card__footer">

            <span>
              <FiCheck />
              Building and learning
            </span>

            <span>
              2026
            </span>

          </div>

        </div>

      </section>


      {/* ====================================
          TECHNOLOGIES
      ==================================== */}

      <div className="home-tech">

        <p className="home-tech__label">
          TECHNOLOGIES I WORK WITH
        </p>

        <TechMarquee />

      </div>


      {/* ====================================
          SELECTED WORK
      ==================================== */}

      <section
        className="home-section home-work"
        id="work"
      >

        <div className="home-section__header">

          <div>

            <p className="home-section__eyebrow">
              01 / SELECTED WORK
            </p>

            <h2>
              Things I've built.
            </h2>

          </div>


          <Link
            to="/projects"
            className="home-section__view-all"
          >
            View all projects

            <FiArrowUpRight />
          </Link>

        </div>


        <p className="home-section__description">

          A selection of applications and digital products I've
          worked on, from AI-powered learning tools to business
          management software.

        </p>


        <div className="work-grid">

        {featuredProjects.map((project, index) => (
  <WorkCard
    key={project.slug}
    project={project}
    index={index}
  />
))}

        </div>

      </section>


      {/* ====================================
          WHAT I DO
      ==================================== */}

      <section className="home-section home-services">

        <div className="home-section__header">

          <div>

            <p className="home-section__eyebrow">
              02 / WHAT I DO
            </p>

            <h2>
              From ideas to working software.
            </h2>

          </div>

        </div>


        <div className="services-grid">

          {services.map((service) => {

            const Icon = service.icon;

            return (

              <article
                key={service.number}
                className="service-card"
              >

                <div className="service-card__top">

                  <span>
                    {service.number}
                  </span>

                  <Icon />

                </div>


                <h3>
                  {service.title}
                </h3>


                <p>
                  {service.description}
                </p>

              </article>

            );

          })}

        </div>

      </section>

      {/* HOW I WORK */}

<Reveal as="section" className="home-section home-process">
  <div className="home-section__header">
    <div>
      <p className="home-section__eyebrow">
        03 / HOW I WORK
      </p>

      <h2>
        A thoughtful approach from idea to launch.
      </h2>
    </div>
  </div>

  <p className="home-section__description">
    Good development starts with understanding the problem.
    I prefer a clear plan, useful progress updates and
    solutions that make sense for the people using the product.
  </p>

  <div className="process-grid">
    <article className="process-card">
      <span>01</span>
      <h3>Understand the goal</h3>
      <p>
        First, I learn what you are trying to achieve,
        who the application is for and what problem needs
        to be solved.
      </p>
    </article>

    <article className="process-card">
      <span>02</span>
      <h3>Plan and build</h3>
      <p>
        I break the work into manageable parts, design
        the interface and develop the features needed
        to make the product useful.
      </p>
    </article>

    <article className="process-card">
      <span>03</span>
      <h3>Test and improve</h3>
      <p>
        I check important user journeys, fix issues and
        refine the experience so the application is
        ready for its intended users.
      </p>
    </article>
  </div>
</Reveal>


      {/* ====================================
          CURRENTLY BUILDING
      ==================================== */}

      {currentProject && (

        <section className="home-current">

          <div className="home-current__content">

            <p className="home-section__eyebrow">
              03 / CURRENTLY BUILDING
            </p>


            <span className="home-current__status">
              <span />
              In development
            </span>


            <h2>
              {currentProject.title}
            </h2>


            <p>
              {currentProject.description}
            </p>


            <Link
              to={`/projects/${currentProject.slug}`}
              className="home-current__link"
            >
              Explore the project

              <FiArrowRight />
            </Link>

          </div>


          <div className="home-current__side">

            <span>
              PROJECT
            </span>

            <strong>
              {currentProject.category}
            </strong>

            <span>
              TECHNOLOGIES
            </span>

            <div className="home-current__tech">

              {currentProject.technologies.map((tech) => (
                <span key={tech}>
                  {tech}
                </span>
              ))}

            </div>

            {currentProject.github && (

              <a
                href={currentProject.github}
                target="_blank"
                rel="noopener noreferrer"
              >
                <FiGithub />

                View on GitHub

                <FiArrowUpRight />
              </a>

            )}

          </div>

        </section>

      )}


      {/* ====================================
          ABOUT INTRODUCTION
      ==================================== */}

      <section className="home-section home-about">

        <div>

          <p className="home-section__eyebrow">
            04 / ABOUT ME
          </p>

          <h2>
            Curiosity drives what I build.
          </h2>

        </div>


        <div className="home-about__content">

          <p>

            I enjoy understanding how software works,
            identifying problems and turning ideas into
            useful applications.

          </p>

          <p>

            My main interests are full-stack web development,
            AI integration and building technology that
            makes everyday processes easier.

          </p>


          <Link
            to="/about"
            className="home-about__link"
          >
            More about me

            <FiArrowRight />
          </Link>

        </div>

      </section>


      {/* ====================================
          CONTACT CTA
      ==================================== */}

      <section className="home-cta">

        <div className="home-cta__content">

          <p>
            HAVE A PROJECT IN MIND?
          </p>

          <h2>
            Let's build something useful.
          </h2>

          <span>
            Have an idea, a project or an opportunity?
            Let's discuss it.
          </span>

        </div>


        <Link
          to="/contact"
          className="home-cta__button"
        >
          Get in touch

          <FiArrowUpRight />
        </Link>

      </section>


    </main>
  );
}
