
import { Note, StringTuning, TuningPreset, ScaleType } from './types';

export const CHROMATIC_SCALE: Note[] = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'];

export const SCALE_INTERVALS: Record<Exclude<ScaleType, 'Ninguna'>, number[]> = {
  'Mayor': [0, 2, 4, 5, 7, 9, 11],
  'Menor': [0, 2, 3, 5, 7, 8, 10],
  'Menor Armónica': [0, 2, 3, 5, 7, 8, 11],
  'Frigia Dominante': [0, 1, 4, 5, 7, 8, 10]
};

export const getScaleNotes = (root: Note, type: ScaleType): Note[] => {
  if (type === 'Ninguna') return [root];
  const rootIndex = CHROMATIC_SCALE.indexOf(root);
  const intervals = SCALE_INTERVALS[type as Exclude<ScaleType, 'Ninguna'>];
  return intervals.map(interval => CHROMATIC_SCALE[(rootIndex + interval) % 12]);
};

export const TUNING_PRESETS: Record<number, TuningPreset[]> = {
  6: [
    {
      name: 'Estándar',
      strings: [
        { name: 'E4', note: 'E', octave: 4 },
        { name: 'B3', note: 'B', octave: 3 },
        { name: 'G3', note: 'G', octave: 3 },
        { name: 'D3', note: 'D', octave: 3 },
        { name: 'A2', note: 'A', octave: 2 },
        { name: 'E2', note: 'E', octave: 2 },
      ]
    },
    {
      name: 'Drop D',
      strings: [
        { name: 'E4', note: 'E', octave: 4 },
        { name: 'B3', note: 'B', octave: 3 },
        { name: 'G3', note: 'G', octave: 3 },
        { name: 'D3', note: 'D', octave: 3 },
        { name: 'A2', note: 'A', octave: 2 },
        { name: 'D2', note: 'D', octave: 2 },
      ]
    },
    {
      name: 'Drop C',
      strings: [
        { name: 'D4', note: 'D', octave: 4 },
        { name: 'A3', note: 'A', octave: 3 },
        { name: 'F3', note: 'F', octave: 3 },
        { name: 'C3', note: 'C', octave: 3 },
        { name: 'G2', note: 'G', octave: 2 },
        { name: 'C2', note: 'C', octave: 2 },
      ]
    },
    {
      name: 'Eb Estándar',
      strings: [
        { name: 'Eb4', note: 'D#', octave: 4 },
        { name: 'Bb3', note: 'A#', octave: 3 },
        { name: 'Gb3', note: 'F#', octave: 3 },
        { name: 'Db3', note: 'C#', octave: 3 },
        { name: 'Ab2', note: 'G#', octave: 2 },
        { name: 'Eb2', note: 'D#', octave: 2 },
      ]
    }
  ],
  7: [
    {
      name: 'Estándar 7',
      strings: [
        { name: 'E4', note: 'E', octave: 4 },
        { name: 'B3', note: 'B', octave: 3 },
        { name: 'G3', note: 'G', octave: 3 },
        { name: 'D3', note: 'D', octave: 3 },
        { name: 'A2', note: 'A', octave: 2 },
        { name: 'E2', note: 'E', octave: 2 },
        { name: 'B1', note: 'B', octave: 1 },
      ]
    },
    {
      name: 'Drop A',
      strings: [
        { name: 'E4', note: 'E', octave: 4 },
        { name: 'B3', note: 'B', octave: 3 },
        { name: 'G3', note: 'G', octave: 3 },
        { name: 'D3', note: 'D', octave: 3 },
        { name: 'A2', note: 'A', octave: 2 },
        { name: 'E2', note: 'E', octave: 2 },
        { name: 'A1', note: 'A', octave: 1 },
      ]
    }
  ],
  8: [
    {
      name: 'Estándar 8',
      strings: [
        { name: 'E4', note: 'E', octave: 4 },
        { name: 'B3', note: 'B', octave: 3 },
        { name: 'G3', note: 'G', octave: 3 },
        { name: 'D3', note: 'D', octave: 3 },
        { name: 'A2', note: 'A', octave: 2 },
        { name: 'E2', note: 'E', octave: 2 },
        { name: 'B1', note: 'B', octave: 1 },
        { name: 'F#1', note: 'F#', octave: 1 },
      ]
    },
    {
      name: 'Drop E',
      strings: [
        { name: 'E4', note: 'E', octave: 4 },
        { name: 'B3', note: 'B', octave: 3 },
        { name: 'G3', note: 'G', octave: 3 },
        { name: 'D3', note: 'D', octave: 3 },
        { name: 'A2', note: 'A', octave: 2 },
        { name: 'E2', note: 'E', octave: 2 },
        { name: 'B1', note: 'B', octave: 1 },
        { name: 'E1', note: 'E', octave: 1 },
      ]
    }
  ]
};

export const FRET_MARKERS = [3, 5, 7, 9, 12];

export const getNoteAtFret = (openNote: Note, fret: number): Note => {
  const openIndex = CHROMATIC_SCALE.indexOf(openNote);
  const noteIndex = (openIndex + fret) % 12;
  return CHROMATIC_SCALE[noteIndex];
};
