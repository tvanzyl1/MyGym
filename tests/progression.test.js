'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const { makeWorkoutExercise } = require('../progression.js');

const exercise = { id: 'squat', name: 'Squat', focus: 'Legs', description: 'Brace hard.' };

test('copies the most recent reps and weights exactly with no automatic adjustment', () => {
  const previous = { sets: [
    { reps: 8, weight: 60 },
    { reps: 6, weight: '62.5' },
    { reps: 12, weight: '' },
  ] };

  const result = makeWorkoutExercise(exercise, { setCount: 3 }, previous);

  assert.deepEqual(result.sets, [
    { reps: 8, weight: 60, done: false },
    { reps: 6, weight: '62.5', done: false },
    { reps: 12, weight: '', done: false },
  ]);
});

test('leaves sets blank when there is no completed workout to copy', () => {
  const result = makeWorkoutExercise(exercise, { setCount: 2 }, undefined);

  assert.deepEqual(result.sets, [
    { reps: '', weight: '', done: false },
    { reps: '', weight: '', done: false },
  ]);
});

test('uses the planned set count and leaves newly added sets blank', () => {
  const previous = { sets: [{ reps: 10, weight: 40 }] };

  const result = makeWorkoutExercise(exercise, { setCount: 2 }, previous);

  assert.deepEqual(result.sets, [
    { reps: 10, weight: 40, done: false },
    { reps: '', weight: '', done: false },
  ]);
});
