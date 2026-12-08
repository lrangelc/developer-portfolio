import React, { useContext } from 'react';
import { makeStyles } from '../../utils/makeStyles';
import Fade from '../Fade/Fade';

import { ThemeContext } from '../../contexts/ThemeContext';

import expImgWhite from '../../assets/svg/experience/expImgWhite.svg';
import expImgBlack from '../../assets/svg/experience/expImgBlack.svg';

import './Experience.css';

function ExperienceCard({ id, company, jobtitle, startYear, endYear }) {
  const { theme } = useContext(ThemeContext);

  const useStyles = makeStyles(() => ({
    experienceCard: {
      backgroundColor: theme.primary30,
      '&:hover': {
        backgroundColor: theme.primary50,
      },
    },
  }));

  const classes = useStyles();

  return (
    <Fade bottom>
      <article key={id} className={`experience-card ${classes.experienceCard}`}>
        <div className="expcard-img" style={{ backgroundColor: theme.primary }}>
          <img
            src={theme.type === 'light' ? expImgBlack : expImgWhite}
            alt=""
          />
        </div>
        <div className="experience-details">
          <p className="experience-dates" style={{ color: theme.primary }}>
            <time>{startYear}</time>
            {' – '}
            <time>{endYear}</time>
          </p>
          <h3 style={{ color: theme.tertiary }}>{jobtitle}</h3>
          <p className="experience-company" style={{ color: theme.tertiary80 }}>
            {company}
          </p>
        </div>
      </article>
    </Fade>
  );
}

export default ExperienceCard;
