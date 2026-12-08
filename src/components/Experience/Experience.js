import React, { useContext } from 'react';

import { ThemeContext } from '../../contexts/ThemeContext';

import './Experience.css';

import ExperienceCard from './ExperienceCard';

import { useFetchExperience } from '../../hooks/useFetchExperience';

function Experience() {
  const { theme } = useContext(ThemeContext);

  const { data, loading } = useFetchExperience();

  return (
    <div
      className="experience"
      id="experience"
      style={{ backgroundColor: theme.secondary }}
    >
      <div className="experience-body">
        <div className="experience-image">
          <img src={theme.expimg} alt="" />
        </div>
        <div className="experience-description">
          <h1 style={{ color: theme.primary }}>Experience</h1>
          {loading ? (
            <p className="experience-loading" style={{ color: theme.tertiary80 }}>
              Loading…
            </p>
          ) : (
            <div
              className="experience-list"
              style={{ '--timeline-color': theme.primary30 }}
            >
              {data.map((exp) => (
                <ExperienceCard
                  key={exp.id}
                  id={exp.id}
                  jobtitle={exp.data.jobtitle}
                  company={exp.data.company}
                  startYear={exp.data.startYear}
                  endYear={exp.data.endYear}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Experience;
