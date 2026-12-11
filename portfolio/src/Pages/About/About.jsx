
import { Link } from "react-router-dom";
import Reveal from "../../components/Reveal/Reveal";
import "./About.css";

const facts = [
  ["Role", "Full-stack web developer"],
  ["Main focus", "Web applications and AI-powered products"],
  ["Frontend", "React, JavaScript and CSS"],
  ["Backend", "Node.js, Express and MongoDB"],
  ["Currently building", "Noted AI"],
];

const story = [
  {
    title: "Curiosity turned into code",
    text: "I started by asking how the websites and applications I used every day actually worked. That curiosity led me into programming, where I began learning how to build things instead of only using them.",
  },
  {
    title: "Learning through real projects",
    text: "I believe building is one of the best ways to learn. Working on products like Noted and WorkWave has helped me understand how frontend interfaces, backend systems, databases and users fit together.",
  },
  {
    title: "Focused on solving useful problems",
    text: "I'm especially interested in education technology, business software and AI integrations. I enjoy looking at an everyday problem and exploring how technology can make it easier to solve.",
  },
];

export default function About() {
  return (
    <main className="content-page about-page">

      <Reveal as="section" className="about-hero">
        <div>
          <p className="content-page__eyebrow">
            A LITTLE ABOUT ME
          </p>

          <h1>I'm Kayode.</h1>

          <p className="about-hero__lead">
            I build digital products with a focus on
            usefulness, clarity and thoughtful engineering.
          </p>

          <p className="about-hero__text">
            I'm a developer interested in the complete
            journey of an application: understanding the
            problem, designing the experience, building
            the backend and making sure the different
            parts work together.
          </p>

          <p className="about-hero__text">
            My main focus is full-stack web development.
            I enjoy working with React, Node.js, Express
            and databases to turn ideas into practical
            applications.
          </p>
        </div>

        <dl className="about-facts">
          {facts.map(([label, value]) => (
            <div key={label} className="about-facts__row">
              <dt>{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
      </Reveal>

      <Reveal as="section" className="about-work">
        <h2 className="about-title">
          Projects that represent my work.
        </h2>

        <p className="about-hero__text">
          Every project teaches me something different.
          These are some of the applications and products
          I've spent time building.
        </p>

        <div className="about-work__grid">

          <article className="about-noted">
            <p className="about-tag">AI & Education</p>

            <h3>Noted AI</h3>

            <p className="about-noted__lead">
              Making learning more interactive.
            </p>

            <p>
              Noted is an AI-powered learning platform
              designed to help students study and help
              teachers create learning activities.

              It brings together study materials, AI tutoring,
              quizzes, revision tools and interactive
              classroom experiences.
            </p>

            <ul className="about-chips">
              <li>AI study tools</li>
              <li>AI tutoring</li>
              <li>Quiz generation</li>
              <li>Flashcards</li>
              <li>Classroom games</li>
              <li>School tools</li>
            </ul>

            <p>
              My work involves both frontend and backend
              development, including APIs, authentication,
              databases and AI integrations.
            </p>

            <Link
              className="about-project-link"
              to="/projects/noted"
            >
              Explore Noted →
            </Link>
          </article>

          <article className="about-small">
            <h3>WorkWave</h3>

            <p>
              A business management application designed
              around multi-branch operations.

              It brings inventory, sales, expenses, products
              and staff management into one system.
            </p>

            <Link
              className="about-project-link"
              to="/projects/workwave"
            >
              Explore WorkWave →
            </Link>
          </article>

          <article className="about-small">
            <h3>Nuvora</h3>

            <p>
              A collaborative school management project
              focused on bringing important administrative
              activities into one application.

              I contributed to the frontend as part of
              a team of three.
            </p>

            <Link
              className="about-project-link"
              to="/projects/nuvora"
            >
              Explore Nuvora →
            </Link>
          </article>

        </div>
      </Reveal>

      <Reveal as="section" className="about-story">
        <h2 className="about-title">
          The journey so far.
        </h2>

        <p className="about-hero__text">
          I'm still learning and improving. I approach
          every new project as an opportunity to become
          a better problem-solver and developer.
        </p>

        <ol>
          {story.map((step) => (
            <li key={step.title}>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </li>
          ))}
        </ol>
      </Reveal>

      <Reveal as="section" className="about-approach">
        <h2 className="about-title">
          What you can expect when working with me.
        </h2>

        <div className="about-approach__grid">
          <article>
            <h3>Clear communication</h3>
            <p>
              I value understanding expectations, sharing
              progress and discussing problems early.
            </p>
          </article>

          <article>
            <h3>Practical solutions</h3>
            <p>
              I focus on the actual needs of a project
              instead of adding features just to make
              an application look complicated.
            </p>
          </article>

          <article>
            <h3>Continuous improvement</h3>
            <p>
              I take feedback seriously, test what I build
              and keep improving the quality of my work.
            </p>
          </article>
        </div>
      </Reveal>

      <Reveal as="section" className="about-end">
        <h2>
          Have a problem worth solving?
        </h2>

        <p>
          Whether you have an application idea, an existing
          product that needs improvement or a development
          opportunity, I'd be glad to understand what
          you're working on.

          Let's discuss the problem and see how I can
          contribute.
        </p>

        <div className="about-end__links">
          <Link className="about-end__primary" to="/contact">
            Discuss a project
          </Link>

          <Link
            className="content-page__link about-end__secondary"
            to="/projects"
          >
            View my work
          </Link>
        </div>
      </Reveal>

    </main>
  );
}
