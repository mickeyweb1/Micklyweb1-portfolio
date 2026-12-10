import { Link, useParams } from "react-router-dom";

import {
  FiArrowLeft,
  FiArrowRight,
  FiArrowUpRight,
  FiGithub,
  FiExternalLink,
} from "react-icons/fi";

import { projects } from "../../data/projects";

import "./ProjectDetails.css";


// ==========================================
// PROJECT DETAILS PAGE
// ==========================================

export default function ProjectDetails() {
  const { id } = useParams();

  const project = projects.find(
    (item) => item.slug === id
  );


  // ========================================
  // PROJECT NOT FOUND
  // ========================================

  if (!project) {
    return (
      <main className="project-details project-details--missing">

        <p className="project-details__eyebrow">
          404 / PROJECT NOT FOUND
        </p>

        <h1>
          This project doesn't exist.
        </h1>

        <p>
          The project you're looking for may have been moved
          or may no longer be available.
        </p>

        <Link
          to="/projects"
          className="project-details__back"
        >
          <FiArrowLeft />

          Back to projects
        </Link>

      </main>
    );
  }


  // ========================================
  // PROJECT INFORMATION
  // ========================================

  const projectIndex = String(
    projects.indexOf(project) + 1
  ).padStart(2, "0");

  const caseStudy = project.caseStudy;


  return (
    <main className="project-details">


      {/* ====================================
          TOP NAVIGATION
      ==================================== */}

      <div className="project-details__topline">

        <Link
          to="/projects"
          className="project-details__back"
        >
          <FiArrowLeft />

          All projects
        </Link>


        <span className="project-details__breadcrumb">
          WORK / {project.category}
        </span>

      </div>


      {/* ====================================
          PROJECT INTRODUCTION
      ==================================== */}

      <section className="project-details__hero">

        <div className="project-details__intro">

          <div className="project-details__labels">

            <span>
              {project.category}
            </span>

            {project.status && (
              <span className="project-details__status">
                {project.status}
              </span>
            )}

          </div>


          <p className="project-details__eyebrow">
            SELECTED PROJECT / {projectIndex}
          </p>


          <h1>
            {project.title}
            <span>.</span>
          </h1>


          <p className="project-details__description">
            {project.overview || project.description}
          </p>


          <div className="project-details__role">

            <span>
              MY ROLE
            </span>

            <strong>
              {project.role || "Developer"}
            </strong>

          </div>


          {/* TECHNOLOGIES */}

          <div className="project-details__tech">

            {project.technologies?.map((technology) => (
              <span key={technology}>
                {technology}
              </span>
            ))}

          </div>


          {/* PROJECT LINKS */}

          <div className="project-details__actions">

            {project.live && (

              <a
                href={project.live}
                target="_blank"
                rel="noopener noreferrer"
                className="project-details__primary"
              >
                Visit live project

                <FiExternalLink />
              </a>

            )}


            {project.github && (

              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="project-details__secondary"
              >
                <FiGithub />

                Source code

                <FiArrowUpRight />
              </a>

            )}

          </div>

        </div>


        <div className="project-details__index">
          {projectIndex}
        </div>

      </section>


      {/* ====================================
          PROJECT PREVIEW
      ==================================== */}

      <section className="project-details__preview">

        {project.image ? (

          <img
            src={project.image}
            alt={`${project.title} project screenshot`}
          />

        ) : (

          <div
            className={`project-details__art project-details__art--${project.visual || "default"}`}
          >

            <span>
              {project.category}
            </span>

            <strong>
              {project.title}
              <span>.</span>
            </strong>

            <p>
              {project.artLabel || project.description}
            </p>

            <small>
              MICKEYWEB / SELECTED WORK
            </small>

          </div>

        )}

      </section>


      {/* ====================================
          PROJECT OVERVIEW
      ==================================== */}

      <section className="project-details__section">

        <div className="project-details__section-heading">

          <p className="project-details__eyebrow">
            01 / OVERVIEW
          </p>

          <h2>
            About the project.
          </h2>

        </div>


        <div className="project-details__section-content">

          <p>
            {project.overview || project.description}
          </p>

        </div>

      </section>


      {/* ====================================
          CASE STUDY
      ==================================== */}

      {caseStudy && (

        <section className="project-details__case-study">


          {/* CHALLENGE */}

          <article className="case-study-card">

            <span>
              02 / THE CHALLENGE
            </span>

            <h3>
              The problem
            </h3>

            <p>
              {caseStudy.challenge}
            </p>

          </article>


          {/* APPROACH */}

          <article className="case-study-card">

            <span>
              03 / THE APPROACH
            </span>

            <h3>
              The solution
            </h3>

            <p>
              {caseStudy.approach}
            </p>

          </article>


          {/* CONTRIBUTION */}

          <article className="case-study-card case-study-card--contribution">

            <span>
              04 / MY CONTRIBUTION
            </span>

            <h3>
              What I worked on
            </h3>

            <p>
              {caseStudy.contribution}
            </p>

          </article>


        </section>

      )}


      {/* ====================================
          FEATURES
      ==================================== */}

      {caseStudy?.features?.length > 0 && (

        <section className="project-details__features">

          <div>

            <p className="project-details__eyebrow">
              05 / CAPABILITIES
            </p>

            <h2>
              Key features.
            </h2>

          </div>


          <div className="project-details__feature-list">

            {caseStudy.features.map((feature, index) => (

              <div
                key={feature}
                className="project-feature"
              >

                <span>
                  {String(index + 1).padStart(2, "0")}
                </span>

                <p>
                  {feature}
                </p>

                <FiArrowUpRight />

              </div>

            ))}

          </div>

        </section>

      )}


      {/* ====================================
          TECH STACK
      ==================================== */}

      <section className="project-details__stack">

        <p className="project-details__eyebrow">
          TECHNOLOGY STACK
        </p>

        <h2>
          Tools behind the project.
        </h2>

        <div className="project-details__stack-list">

          {project.technologies?.map((technology) => (

            <span key={technology}>
              {technology}
            </span>

          ))}

        </div>

      </section>


      {/* ====================================
          NEXT PROJECT
      ==================================== */}

      <section className="project-details__closing">

        <div>

          <p>
            THANKS FOR EXPLORING
          </p>

          <h2>
            Explore more of my work.
          </h2>

        </div>


        <Link
          to="/projects"
          className="project-details__closing-button"
        >
          All projects

          <FiArrowRight />
        </Link>

      </section>


    </main>
  );
}
