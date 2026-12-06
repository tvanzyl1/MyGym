(() => {
  'use strict';

  function movePlanEntry(plan, entryId, direction) {
    const index = plan.findIndex(entry => entry.id === entryId);
    if (index < 0 || ![-1, 1].includes(direction)) return false;
    const weekday = plan[index].weekday;
    let neighbor = index + direction;
    while (neighbor >= 0 && neighbor < plan.length && plan[neighbor].weekday !== weekday) neighbor += direction;
    if (neighbor < 0 || neighbor >= plan.length) return false;
    [plan[index], plan[neighbor]] = [plan[neighbor], plan[index]];
    return true;
  }

  const routine = { movePlanEntry };
  globalThis.MyGymRoutine = routine;
  if (typeof module !== 'undefined' && module.exports) module.exports = routine;
})();
