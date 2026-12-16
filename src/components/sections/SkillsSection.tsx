import { SectionHeading } from "@/components/ui/SectionHeading";
import {
  AWARDS_LIST,
  EDUCATION_LIST,
  EXPERIENCE_LIST,
  SKILLS_LIST,
} from "@/data/portfolio";

export function SkillsSection() {
  return (
    <section className="skills section" id="skills">
      <div className="container">
        <SectionHeading title="Skills" />

        <div className="skills-content">
          <div className="skills-description">
            <h3>Education &amp; Skills</h3>
            <p>
              For more than 5 years our experts have been accomplishing modern
              Web Development, new-generation web interfaces, and scalable
              front-end architectures.
            </p>
          </div>

          <div className="skills-grid education-all">
            <div>
              <h4 className="skills-column-badge">Education</h4>
              <ul className="edu-list">
                {EDUCATION_LIST.map((edu) => (
                  <li key={`${edu.year}-${edu.title}`} className="item">
                    <span className="year">{edu.year}</span>
                    <p>
                      <span>{edu.title}</span> - {edu.institution}
                    </p>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="skills-column-badge">Skills</h4>
              <ul className="bars">
                {SKILLS_LIST.map((skill) => (
                  <li key={skill.name} className="bar">
                    <div className="info">
                      <span>{skill.name}</span>
                      <span>{skill.percentage}%</span>
                    </div>
                    <div
                      className="line"
                      role="progressbar"
                      aria-label={skill.name}
                      aria-valuenow={skill.percentage}
                      aria-valuemin={0}
                      aria-valuemax={100}
                    >
                      <div
                        className="line-fill"
                        style={{ width: `${skill.percentage}%` }}
                      />
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="skills-column-badge">Awards</h4>
              <ul className="edu-list">
                {AWARDS_LIST.map((award) => (
                  <li key={`${award.year}-${award.title}`} className="item">
                    <span className="year">{award.year}</span>
                    <p>
                      <span>{award.title}</span> - {award.organization}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="skills-description">
            <h3>Work &amp; Experience</h3>
          </div>

          <div className="skills-grid">
            {EXPERIENCE_LIST.map((exp) => (
              <article
                key={`${exp.role}-${exp.company}`}
                className="experience-card"
              >
                <div className="upper">
                  <h3>{exp.role}</h3>
                  <h5>{exp.employmentType}</h5>
                  <span>{exp.period}</span>
                </div>
                <div className="hr" />
                <h4>
                  <span className="skills-column-badge">{exp.company}</span>
                </h4>
                <p>{exp.description}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
