import { css } from '@emotion/css';

const breakpoints = {
  down: (key) => {
    const map = { xs: 600, sm: 960, md: 1280, lg: 1920 };
    return `@media (max-width:${(map[key] || 600) - 0.05}px)`;
  },
  up: (key) => {
    const map = { xs: 0, sm: 600, md: 960, lg: 1280, xl: 1920 };
    return `@media (min-width:${map[key] || 0}px)`;
  },
};

/**
 * Lightweight makeStyles stand-in (replaces @material-ui/core/styles).
 * Supports object styles and MUI-like breakpoint helpers via emotion/css.
 */
export function makeStyles(stylesOrFn) {
  return function useStyles() {
    const styles =
      typeof stylesOrFn === 'function'
        ? stylesOrFn({ breakpoints })
        : stylesOrFn;
    const classes = {};
    for (const key of Object.keys(styles)) {
      classes[key] = css(styles[key]);
    }
    return classes;
  };
}
