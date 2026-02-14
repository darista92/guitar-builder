
import React from 'react';
import { Orientation, Note, StringTuning } from '../types';
import { getNoteAtFret, FRET_MARKERS } from '../constants';

interface FretboardProps {
  orientation: Orientation;
  rootNote: Note | null;
  scaleNotes: Note[];
  currentTuning: StringTuning[];
}

const Fretboard: React.FC<FretboardProps> = ({ orientation, rootNote, scaleNotes, currentTuning }) => {
  const numFrets = 13; // Open string + 12 frets
  const isHorizontal = orientation === 'horizontal';

  // We reverse the tuning array so that the "Low" (thicker) strings come first in our mapping.
  const displayStrings = [...currentTuning].reverse();

  return (
    <div className={`relative flex flex-col items-center w-full overflow-x-auto p-4 md:p-8`}>
      
      {/* Container for the whole board including labels */}
      <div className={`flex ${isHorizontal ? 'flex-row' : 'flex-col'} items-center`}>
        
        {/* Open Note Labels (The "Headstock" area) */}
        <div 
          className={`
            flex items-center justify-center font-bold text-amber-500/80 mb-2
            ${isHorizontal ? 'flex-col-reverse h-64 w-12 mr-2' : 'flex-row w-64 h-12'}
          `}
        >
          {displayStrings.map((tuning, i) => (
            <div key={`label-${i}`} className="flex-1 flex items-center justify-center text-sm font-mono tracking-tighter">
              {tuning.note}
            </div>
          ))}
        </div>

        {/* The Actual Fretboard */}
        <div 
          className={`
            fretboard-shadow wood-texture rounded-lg border-2 border-[#3d2f26] relative
            ${isHorizontal ? 'w-full min-w-[800px] h-64 flex' : 'h-[800px] w-64 flex flex-col'}
          `}
        >
          {/* Frets */}
          {Array.from({ length: numFrets }).map((_, fretIndex) => (
            <div 
              key={`fret-${fretIndex}`}
              className={`
                relative flex border-[#5c4a3d]
                ${isHorizontal ? 'flex-col flex-1 border-r' : 'flex-row w-full border-b h-[7.69%]'}
                ${fretIndex === 0 ? (isHorizontal ? 'flex-[0.5] border-r-4 border-yellow-200/30' : 'h-[3.8%] border-b-4 border-yellow-200/30') : ''}
              `}
            >
              {/* Fret Markers */}
              {FRET_MARKERS.includes(fretIndex) && (
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-40">
                  {fretIndex === 12 ? (
                    <div className={`flex ${isHorizontal ? 'flex-col space-y-8' : 'flex-row space-x-8'}`}>
                      <div className="w-3 h-3 bg-gray-400 rounded-full shadow-inner" />
                      <div className="w-3 h-3 bg-gray-400 rounded-full shadow-inner" />
                    </div>
                  ) : (
                    <div className="w-3 h-3 bg-gray-400 rounded-full shadow-inner" />
                  )}
                </div>
              )}

              {/* Fret Number Label */}
              <div className={`absolute ${isHorizontal ? '-bottom-8 left-1/2 -translate-x-1/2' : '-left-8 top-1/2 -translate-y-1/2'} text-[10px] font-mono text-gray-600 font-bold`}>
                {fretIndex}
              </div>

              {/* Strings & Notes */}
              <div className={`absolute inset-0 flex ${isHorizontal ? 'flex-col-reverse' : 'flex-row'}`}>
                {displayStrings.map((tuning, stringIndex) => {
                  const note = getNoteAtFret(tuning.note, fretIndex);
                  const isInScale = scaleNotes.includes(note);
                  const isRoot = rootNote === note;
                  
                  // String thickness
                  const thickness = 2.5 - (stringIndex * (1.5 / (displayStrings.length - 1)));

                  return (
                    <div 
                      key={`string-${stringIndex}-fret-${fretIndex}`}
                      className={`relative flex-1 flex items-center justify-center`}
                    >
                      {/* String line */}
                      <div 
                        className={`
                          absolute bg-gradient-to-r from-gray-500 via-gray-300 to-gray-500 opacity-70 string-glow
                          ${isHorizontal ? 'w-full' : 'h-full'}
                        `}
                        style={{
                          height: isHorizontal ? `${thickness}px` : '100%',
                          width: isHorizontal ? '100%' : `${thickness}px`
                        }}
                      />

                      {/* Note Marker */}
                      {isInScale && (
                        <div 
                          className={`
                            z-10 w-7 h-7 rounded-full flex items-center justify-center font-bold text-[10px] 
                            shadow-[0_0_15px_rgba(255,255,255,0.4)] transition-all duration-300 transform scale-110
                            ${isRoot ? 'bg-amber-500 text-black ring-2 ring-white/50' : 'bg-white text-black'}
                          `}
                        >
                          {note}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Fretboard;
