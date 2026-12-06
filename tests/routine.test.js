'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const { movePlanEntry } = require('../routine.js');
const { makeWorkoutExercise } = require('../progression.js');

test('reorders a seeded routine while keeping the exercises and their next-session weights', () => {
  const exercises = [
    { id: 'squat', name: 'Squat', focus: 'Legs' },
    { id: 'bench', name: 'Bench press', focus: 'Chest' },
    { id: 'row', name: 'Seated row', focus: 'Back' },
    { id: 'run', name: 'Run', focus: 'Cardio' },
  ];
  const plan = [
    { id: 'plan-squat', weekday: 0, exerciseId: 'squat', setCount: 3 },
    { id: 'plan-run', weekday: 2, exerciseId: 'run', setCount: 1 },
    { id: 'plan-bench', weekday: 0, exerciseId: 'bench', setCount: 3 },
    { id: 'plan-row', weekday: 0, exerciseId: 'row', setCount: 2 },
  ];
  const previousSession = { exercises: [
    { exerciseId: 'squat', status: 'completed', sets: [{ reps: 8, weight: 80 }, { reps: 8, weight: 80 }, { reps: 6, weight: 85 }] },
    { exerciseId: 'bench', status: 'completed', sets: [{ reps: 10, weight: 50 }, { reps: 8, weight: 55 }, { reps: 6, weight: 60 }] },
    { exerciseId: 'row', status: 'completed', sets: [{ reps: 12, weight: 40 }, { reps: 12, weight: 45 }] },
  ] };

  assert.equal(movePlanEntry(plan, 'plan-row', -1), true);

  const orderedRoutine = plan.filter(entry => entry.weekday === 0);
  assert.deepEqual(orderedRoutine.map(entry => entry.exerciseId), ['squat', 'row', 'bench']);
  assert.deepEqual(plan.filter(entry => entry.weekday === 2).map(entry => entry.exerciseId), ['run']);

  const nextWorkout = orderedRoutine.map(entry => {
    const exercise = exercises.find(item => item.id === entry.exerciseId);
    const previous = previousSession.exercises.find(item => item.exerciseId === entry.exerciseId);
    return makeWorkoutExercise(exercise, entry, previous);
  });
  assert.deepEqual(nextWorkout.map(item => item.name), ['Squat', 'Seated row', 'Bench press']);
  assert.deepEqual(nextWorkout.map(item => item.sets.map(set => set.weight)), [
    [80, 80, 85],
    [40, 45],
    [50, 55, 60],
  ]);
  assert.deepEqual(previousSession.exercises.map(item => item.sets.map(set => set.weight)), [
    [80, 80, 85],
    [50, 55, 60],
    [40, 45],
  ]);
});

test('does not move an entry past the first or last exercise of its weekday', () => {
  const plan = [
    { id: 'a', weekday: 0 },
    { id: 'other-day', weekday: 1 },
    { id: 'b', weekday: 0 },
  ];

  assert.equal(movePlanEntry(plan, 'a', -1), false);
  assert.equal(movePlanEntry(plan, 'b', 1), false);
  assert.deepEqual(plan.map(entry => entry.id), ['a', 'other-day', 'b']);
});
