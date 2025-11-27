// src/theme/wemalo-theme.ts
import type { Theme } from "@cloudscape-design/components/theming";

const wemaloOrange = "#ff6600ff";
const wemaloOrangeHover = "#e56d00";
const wemaloOrangeActive = "#cc6000";

export const wemaloTheme: Theme = {
  
  contexts: {
    'top-navigation': {
         tokens: {
            colorTextAccent: wemaloOrange,
            colorTextLinkDefault: wemaloOrange,
            colorTextLinkHover: wemaloOrangeHover,
         },
      },
  },

  tokens: {
    // Typography
    fontFamilyBase: "'Inter', sans-serif",


    // ====== ACCENT (links, botones, highlights) ======
    colorTextAccent: wemaloOrange,

    // ====== LINKS ======
    colorTextLinkDefault: wemaloOrange,
       colorTextLinkHover: wemaloOrangeHover,

    // ====== BUTTON PRIMARY ======
    colorBackgroundButtonPrimaryDefault: wemaloOrange,
    colorBackgroundButtonPrimaryHover: wemaloOrangeHover,
    colorBackgroundButtonPrimaryActive: wemaloOrangeActive,

    // ====== FOCUS / SELECTION ======
    colorBorderItemFocused: wemaloOrange,
    colorBorderItemSelected: wemaloOrange,

    // ====== SIDENAV ======

  },
};
