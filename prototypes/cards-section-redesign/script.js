(function bootstrapCardsPrototype() {
  "use strict";

  /**
   * Build a human-readable reset label to midnight.
   * @param {Date} now
   * @returns {string}
   */
  function buildResetLabel(now) {
    const nextReset = new Date(now);
    nextReset.setHours(24, 0, 0, 0);

    const diffMs = Math.max(nextReset.getTime() - now.getTime(), 0);
    const totalMinutes = Math.ceil(diffMs / 60000);
    const hours = Math.floor(totalMinutes / 60);
    const minutes = totalMinutes % 60;

    return "Resets tomorrow at 12:00 AM (in " + hours + "h " + minutes + "m)";
  }

  /**
   * Update all reset labels in both prototypes.
   * @returns {void}
   */
  function renderResetTimers() {
    const label = buildResetLabel(new Date());
    const resetElements = document.querySelectorAll(".js-reset-timer");

    resetElements.forEach(function applyLabel(node) {
      node.textContent = label;
    });
  }

  renderResetTimers();
  setInterval(renderResetTimers, 60 * 1000);
})();
