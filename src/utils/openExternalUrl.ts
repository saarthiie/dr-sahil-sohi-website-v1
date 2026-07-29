"use client";

import React from "react";

/**
 * Safely opens an external URL in a new tab/window without triggering
 * iframe ERR_BLOCKED_BY_RESPONSE errors in sandboxed preview environments.
 */
export const openExternalUrl = (url: string, e?: React.MouseEvent) => {
  if (e) {
    e.preventDefault();
    e.stopPropagation();
  }

  // First try opening in a new tab/window
  const newWin = window.open(url, "_blank", "noopener,noreferrer");

  // If blocked by browser popup blocker or trapped in an iframe sandbox
  if (!newWin || newWin.closed || typeof newWin.closed === "undefined") {
    try {
      if (window.top && window.top !== window) {
        window.top.location.href = url;
      } else {
        window.location.href = url;
      }
    } catch (err) {
      window.location.href = url;
    }
  }
};
