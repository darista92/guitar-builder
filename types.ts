
export type Orientation = 'horizontal' | 'vertical';

export type Note = 'C' | 'C#' | 'D' | 'D#' | 'E' | 'F' | 'F#' | 'G' | 'G#' | 'A' | 'A#' | 'B';

export type ScaleType = 'Ninguna' | 'Mayor' | 'Menor' | 'Menor Armónica' | 'Frigia Dominante';

export interface FretData {
  fretNumber: number;
  notes: string[]; // Para cada cuerda
}

export interface StringTuning {
  name: string;
  note: Note;
  octave: number;
}

export interface TuningPreset {
  name: string;
  strings: StringTuning[];
}

export interface Song {
  title: string;
  artist: string;
  description: string;
  youtubeUrl: string;
  tabUrl: string;
}
