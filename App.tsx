
import React, { useState, useEffect, useMemo } from 'react';
import Fretboard from './components/Fretboard';
import { Orientation, Note, ScaleType, Song } from './types';
import { CHROMATIC_SCALE, TUNING_PRESETS, getScaleNotes } from './constants';
import { getMetalSongRecommendations } from './services/geminiService';

const App: React.FC = () => {
  const [orientation, setOrientation] = useState<Orientation>('horizontal');
  const [numStrings, setNumStrings] = useState<number>(6);
  const [selectedTuningName, setSelectedTuningName] = useState<string>('Estándar');
  const [selectedNote, setSelectedNote] = useState<Note | null>(null);
  const [selectedScale, setSelectedScale] = useState<ScaleType>('Ninguna');
  const [songs, setSongs] = useState<Song[]>([]);
  const [isLoadingSongs, setIsLoadingSongs] = useState<boolean>(false);

  const availableTunings = useMemo(() => TUNING_PRESETS[numStrings] || [], [numStrings]);
  
  const currentTuning = useMemo(() => {
    const tuning = availableTunings.find(t => t.name === selectedTuningName);
    return tuning ? tuning.strings : availableTunings[0].strings;
  }, [availableTunings, selectedTuningName]);

  const scaleNotes = useMemo(() => {
    if (!selectedNote) return [];
    return getScaleNotes(selectedNote, selectedScale);
  }, [selectedNote, selectedScale]);

  useEffect(() => {
    if (selectedNote) {
      const fetchSongs = async () => {
        setIsLoadingSongs(true);
        const recommendedSongs = await getMetalSongRecommendations(
          selectedNote, 
          selectedScale, 
          selectedTuningName
        );
        setSongs(recommendedSongs);
        setIsLoadingSongs(false);
      };
      fetchSongs();
    } else {
      setSongs([]);
    }
  }, [selectedNote, selectedScale, selectedTuningName]);

  useEffect(() => {
    const defaultTuning = availableTunings.find(t => t.name.includes('Estándar')) || availableTunings[0];
    setSelectedTuningName(defaultTuning.name);
  }, [numStrings, availableTunings]);

  const selectStyle = "bg-[#1a1a1a] border border-white/10 rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500 transition-all cursor-pointer hover:border-amber-500/50";
  const labelStyle = "text-[10px] uppercase tracking-widest text-gray-500 font-bold px-1";

  const scaleOptions: ScaleType[] = ['Ninguna', 'Mayor', 'Menor', 'Menor Armónica', 'Frigia Dominante'];

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white flex flex-col font-sans selection:bg-amber-500 selection:text-black">
      <header className="sticky top-0 z-50 bg-[#0a0a0a]/80 backdrop-blur-md border-b border-white/10 px-6 py-4 shadow-xl">
        <div className="max-w-7xl mx-auto flex flex-col xl:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-amber-400 to-orange-600 rounded-lg flex items-center justify-center shadow-lg transform rotate-3">
              <span className="text-2xl font-bold">🎸</span>
            </div>
            <h1 className="text-xl md:text-2xl font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-400">
              GUITAR <span className="text-amber-500">BOOSTER</span>
            </h1>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-5 gap-4 w-full xl:w-auto">
            <div className="flex flex-col gap-1">
              <label className={labelStyle}>Diseño</label>
              <select 
                value={orientation}
                onChange={(e) => setOrientation(e.target.value as Orientation)}
                className={selectStyle}
              >
                <option value="horizontal">Horizontal</option>
                <option value="vertical">Vertical</option>
              </select>
            </div>

            <div className="flex flex-col gap-1">
              <label className={labelStyle}>Cuerdas</label>
              <select 
                value={numStrings}
                onChange={(e) => setNumStrings(parseInt(e.target.value))}
                className={selectStyle}
              >
                <option value={6}>6 Cuerdas</option>
                <option value={7}>7 Cuerdas</option>
                <option value={8}>8 Cuerdas</option>
              </select>
            </div>

            <div className="flex flex-col gap-1">
              <label className={labelStyle}>Afinación</label>
              <select 
                value={selectedTuningName}
                onChange={(e) => setSelectedTuningName(e.target.value)}
                className={selectStyle}
              >
                {availableTunings.map(t => (
                  <option key={t.name} value={t.name}>{t.name}</option>
                ))}
              </select>
            </div>

            <div className="flex flex-col gap-1">
              <label className={labelStyle}>Tónica</label>
              <select 
                value={selectedNote || ''}
                onChange={(e) => setSelectedNote(e.target.value as Note || null)}
                className={selectStyle}
              >
                <option value="">Ninguna</option>
                {CHROMATIC_SCALE.map(note => (
                  <option key={note} value={note}>{note}</option>
                ))}
              </select>
            </div>

            <div className="flex flex-col gap-1">
              <label className={labelStyle}>Escala</label>
              <select 
                value={selectedScale}
                onChange={(e) => setSelectedScale(e.target.value as ScaleType)}
                className={selectStyle}
                disabled={!selectedNote}
              >
                {scaleOptions.map(option => (
                  <option key={option} value={option}>{option}</option>
                ))}
              </select>
            </div>
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-7xl mx-auto w-full px-6 py-12 flex flex-col items-center">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-black mb-4 leading-tight">
            Mejora tus <span className="text-amber-500">Habilidades</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto text-lg">
            {selectedNote && selectedScale !== 'Ninguna' ? (
              <>Visualizando la escala de <span className="text-white font-semibold">{selectedNote} {selectedScale}</span> en <span className="text-amber-400 font-semibold">{selectedTuningName}</span>.</>
            ) : selectedNote ? (
              <>Visualizando todas las notas <span className="text-white font-semibold">{selectedNote}</span> en <span className="text-amber-400 font-semibold">{selectedTuningName}</span>.</>
            ) : (
              <>Selecciona una nota tónica y una escala para comenzar a mapear el diapasón.</>
            )}
          </p>
        </div>

        <div className="w-full bg-[#111] rounded-3xl p-4 md:p-12 border border-white/5 shadow-2xl relative overflow-hidden mb-16">
          <div className="absolute inset-0 bg-gradient-to-br from-amber-500/5 to-transparent opacity-50 pointer-events-none" />
          <Fretboard 
            orientation={orientation} 
            rootNote={selectedNote} 
            scaleNotes={scaleNotes} 
            currentTuning={currentTuning} 
          />
        </div>

        {selectedNote && (
          <div className="w-full max-w-5xl">
            <div className="flex items-center justify-between mb-8">
              <h3 className="text-2xl font-bold flex items-center gap-3">
                <span className="text-amber-500">🔥</span> Maestría en Canciones de Metal
                <span className="text-sm font-normal text-gray-500 ml-2">Canciones en {selectedNote} {selectedScale !== 'Ninguna' ? selectedScale : ''} ({selectedTuningName})</span>
              </h3>
              {isLoadingSongs && (
                <div className="flex items-center gap-2 text-amber-500 animate-pulse">
                  <div className="w-2 h-2 bg-amber-500 rounded-full" />
                  <span className="text-xs font-bold uppercase tracking-widest">Buscando en Archivos...</span>
                </div>
              )}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {songs.length > 0 ? (
                songs.map((song, idx) => (
                  <div 
                    key={`${song.title}-${idx}`}
                    className="group bg-[#161616] border border-white/5 p-6 rounded-2xl hover:border-amber-500/30 transition-all duration-300 transform hover:-translate-y-1"
                  >
                    <div className="flex justify-between items-start mb-4">
                      <div className="w-10 h-10 bg-black rounded-lg flex items-center justify-center border border-white/10 text-xl group-hover:border-amber-500/50 transition-colors">
                        💿
                      </div>
                      <div className="flex flex-col gap-1 items-end">
                        <div className="px-2 py-1 bg-amber-500/10 text-amber-500 text-[10px] font-bold rounded uppercase tracking-tighter">
                          Metal
                        </div>
                      </div>
                    </div>
                    <h4 className="text-lg font-bold text-white mb-1 line-clamp-1">{song.title}</h4>
                    <p className="text-amber-500/70 text-sm font-semibold mb-3">{song.artist}</p>
                    <p className="text-gray-500 text-xs leading-relaxed line-clamp-3 mb-6">{song.description}</p>
                    
                    <div className="flex flex-col gap-2">
                      <a 
                        href={song.youtubeUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center text-gray-400 text-xs font-bold gap-2 hover:text-white transition-colors"
                      >
                        VER EN YOUTUBE <span className="transform group-hover:translate-x-1 transition-transform">→</span>
                      </a>
                      <a 
                        href={song.tabUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center text-amber-500/60 text-xs font-bold gap-2 hover:text-amber-500 transition-colors"
                      >
                        VER TABS DE GUITARRA <span className="transform group-hover:translate-x-1 transition-transform">→</span>
                      </a>
                    </div>
                  </div>
                ))
              ) : !isLoadingSongs ? (
                <div className="col-span-full py-12 text-center bg-[#111] rounded-2xl border border-dashed border-white/10">
                  <p className="text-gray-500 italic">No se encontraron canciones para esta combinación específica. ¡Prueba otra tonalidad o escala!</p>
                </div>
              ) : null}
            </div>
          </div>
        )}
      </main>

      <footer className="border-t border-white/5 py-8 px-6 text-center">
        <p className="text-gray-600 text-sm">
          Creado para guitarristas por el motor de <span className="text-amber-500/80">Guitar Booster</span>. © 2024
        </p>
      </footer>
    </div>
  );
};

export default App;
