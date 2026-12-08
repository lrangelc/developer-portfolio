import React, { useContext } from 'react';
import { makeStyles } from '../../utils/makeStyles';
import Fade from '../Fade/Fade';

import { ThemeContext } from '../../contexts/ThemeContext';

import { AiOutlineFolder } from 'react-icons/ai';

import './Achievement.css';

function AchievementCard({ id, title, details, date, field, image }) {
  const { theme } = useContext(ThemeContext);

  const useStyles = makeStyles(() => ({
    achievementCard: {
      backgroundColor: theme.primary30,
      '&:hover': {
        backgroundColor: theme.primary50,
      },
    },
  }));

  const classes = useStyles();

  return (
    <Fade bottom>
      <article
        key={id}
        className={`achievement-card ${classes.achievementCard}`}
      >
        <div className="achievecard-content">
          <h2 style={{ color: theme.tertiary }}>{title}</h2>
          <p style={{ color: theme.tertiary80 }}>{details}</p>
          <footer className="achievecard-meta" style={{ color: theme.primary }}>
            <time>{date}</time>
            <span className="achievecard-field">
              <AiOutlineFolder aria-hidden="true" />
              <span>{field}</span>
            </span>
          </footer>
        </div>
        <img
          className="achievecard-media"
          src={image}
          alt=""
          loading="lazy"
          decoding="async"
        />
      </article>
    </Fade>
  );
}

export default AchievementCard;
