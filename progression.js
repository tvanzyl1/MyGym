(() => {
  'use strict';

  function makeWorkoutExercise(exercise, entry, previous) {
    const sets = Array.from({ length: entry.setCount }, (_, index) => {
      const oldSet = previous?.sets?.[index];
      return { reps: oldSet?.reps ?? '', weight: oldSet?.weight ?? '', done: false };
    });
    return { exerciseId: exercise.id, name: exercise.name, focus: exercise.focus, description: exercise.description, status: 'in-progress', sets };
  }

  const progression = { makeWorkoutExercise };
  globalThis.MyGymProgression = progression;
  if (typeof module !== 'undefined' && module.exports) module.exports = progression;
})();
