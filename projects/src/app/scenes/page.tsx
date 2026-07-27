"use client";

import { useState, useEffect, useRef } from "react";
import { CITY_DATA, City, Attraction } from "@/data/city-data";
import { CITY_PHOTOS, getCityPhotoById, getAttractionPhoto } from "@/data/city-photos";
import { getCityDialogue, getLocationDialogue, LocationDialogue, DialogueNode } from "@/data/city-dialogues";
import { getAttractionDialogue } from "@/data/attraction-dialogues";
import { getAttractionNPC } from "@/data/city-npcs";
import { useProgress } from "@/hooks/useProgress";
import { useAuth } from "@/hooks/useAuth";
import { MapPin, ArrowLeft, Coins, Star, Sparkles, ChevronRight, X, RotateCcw } from "lucide-react";

type ViewType = "map" | "welcome" | "explore" | "location" | "dialogue";

interface DialogueMessage {
  type: 'npc' | 'player' | 'response';
  text: string;
  translation: string;
}

interface DialogueState {
  locationDialogue: LocationDialogue;
  dialogueIndex: number;
  // History of all messages shown (for scrolling)
  messageHistory: DialogueMessage[];
  // Current phase: 'npc_speaking' | 'player_choosing' | 'response'
  phase: 'npc_speaking' | 'player_choosing' | 'response';
  selectedOption: number | null;
  showReward: boolean;
  showTranslation: boolean;
}

// City positions on the map (percentage) - aligned with manga-style SVG
// Each city has at least 6-8% spacing from others
const CITY_POSITIONS: Record<string, { top: string; left: string }> = {
  "北海道": { top: "8%", left: "72%" },     // Hokkaido island (far northeast)
  "仙台": { top: "22%", left: "70%" },      // Tohoku region
  "金沢": { top: "35%", left: "42%" },      // Central Honshu, Sea of Japan side
  "東京": { top: "38%", left: "65%" },      // Eastern Honshu
  "横浜": { top: "45%", left: "60%" },      // South of Tokyo
  "箱根": { top: "50%", left: "55%" },      // Southwest of Tokyo
  "名古屋": { top: "45%", left: "50%" },    // Central Honshu
  "京都": { top: "48%", left: "40%" },      // West-central Honshu
  "大阪": { top: "55%", left: "35%" },      // South of Kyoto
  "神戸": { top: "60%", left: "30%" },      // West of Osaka
  "奈良": { top: "52%", left: "45%" },      // East of Osaka
  "広島": { top: "55%", left: "22%" },      // Western Honshu
  "福岡": { top: "62%", left: "18%" },      // Northern Kyushu
  "長崎": { top: "68%", left: "12%" },      // Western Kyushu
  "沖縄": { top: "85%", left: "25%" },      // Far south (isolated island)
};

export default function ScenesPage() {
  const { user } = useAuth();
  const { progress, addCoins, completeAttraction } = useProgress(user?.id);
  const [view, setView] = useState<ViewType>("map");
  const [selectedCity, setSelectedCity] = useState<City | null>(null);
  const [selectedAttraction, setSelectedAttraction] = useState<Attraction | null>(null);
  const [dialogueState, setDialogueState] = useState<DialogueState | null>(null);
  const [fadeIn, setFadeIn] = useState(true);
  const dialogueContainerRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to bottom when new messages are added
  useEffect(() => {
    if (dialogueContainerRef.current && view === "dialogue" && dialogueState) {
      requestAnimationFrame(() => {
        if (dialogueContainerRef.current) {
          dialogueContainerRef.current.scrollTop = dialogueContainerRef.current.scrollHeight;
        }
      });
    }
  }, [dialogueState?.messageHistory.length, view]);

  const transitionTo = (newView: ViewType) => {
    setFadeIn(false);
    setTimeout(() => {
      setView(newView);
      setFadeIn(true);
    }, 300);
  };

  const handleCityClick = (city: City) => {
    setSelectedCity(city);
    transitionTo("welcome");
  };

  const handleExploreCity = () => {
    transitionTo("explore");
  };

  const handleAttractionClick = (attraction: Attraction) => {
    setSelectedAttraction(attraction);
    transitionTo("location");
  };

  const handleMeetNPC = () => {
    if (!selectedCity || !selectedAttraction) return;
    
    // First check for attraction-specific dialogue
    const attractionDialogue = getAttractionDialogue(selectedAttraction.name);
    let locationDialogue: LocationDialogue;
    
    if (attractionDialogue) {
      // Use NPC info from attraction dialogue if available, otherwise fall back
      const fallbackNpc = getAttractionNPC(selectedCity.id, selectedAttraction.name);
      const dialogueNpc = attractionDialogue.npc;
      locationDialogue = {
        cityId: selectedCity.id,
        locationName: selectedAttraction.name,
        npcName: dialogueNpc?.name || fallbackNpc?.npcName || "NPC",
        npcRole: dialogueNpc?.name || fallbackNpc?.npcRole || "",
        npcEmoji: dialogueNpc?.avatar || fallbackNpc?.npcEmoji || "🧑",
        dialogues: attractionDialogue.dialogues,
        rewardCoins: 10,
        rewardExp: 20,
      };
    } else {
      const fallback = getLocationDialogue(selectedCity.id, selectedAttraction);
      if (!fallback || fallback.dialogues.length === 0) return;
      locationDialogue = fallback;
    }
    
    const firstDialogue = locationDialogue.dialogues[0];
    setDialogueState({
      locationDialogue,
      dialogueIndex: 0,
      messageHistory: [{ type: 'npc', text: firstDialogue.npcText, translation: firstDialogue.npcTranslation }],
      phase: 'player_choosing',
      selectedOption: null,
      showReward: false,
      showTranslation: false,
    });
    transitionTo("dialogue");
  };

  const handleDialogueOption = (optionIndex: number) => {
    if (!dialogueState) return;
    const currentDialogue = dialogueState.locationDialogue.dialogues[dialogueState.dialogueIndex];
    const option = currentDialogue.options[optionIndex];
    
    // Add player's choice to history
    const newHistory: DialogueMessage[] = [
      ...dialogueState.messageHistory,
      { type: 'player', text: option.text, translation: option.translation },
      { type: 'response', text: option.response, translation: option.responseTranslation },
    ];

    const nextIndex = dialogueState.dialogueIndex + 1;
    
    if (nextIndex < dialogueState.locationDialogue.dialogues.length) {
      // Add next NPC message to history
      const nextDialogue = dialogueState.locationDialogue.dialogues[nextIndex];
      newHistory.push({ type: 'npc', text: nextDialogue.npcText, translation: nextDialogue.npcTranslation });
      
      setDialogueState({
        ...dialogueState,
        dialogueIndex: nextIndex,
        messageHistory: newHistory,
        phase: 'player_choosing', // Show options for next dialogue
        selectedOption: null,
        showTranslation: false,
      });
      return;
    }

    // End of dialogue - show reward
    setDialogueState({
      ...dialogueState,
      messageHistory: newHistory,
      phase: 'response',
      selectedOption: optionIndex,
      showReward: true,
    });

    // Give rewards
    addCoins(dialogueState.locationDialogue.rewardCoins);
    if (selectedCity && selectedAttraction) {
      completeAttraction(selectedCity.id, selectedAttraction.name);
    }
  };

  const handleFinishDialogue = () => {
    setDialogueState(null);
    transitionTo("explore");
  };

  const handleReplayDialogue = () => {
    if (!selectedCity || !selectedAttraction) return;
    // Reset dialogue state to start over
    const locationDialogue = getLocationDialogue(selectedCity.id, selectedAttraction);
    if (!locationDialogue) return;
    
    const firstDialogue = locationDialogue.dialogues[0];
    setDialogueState({
      locationDialogue,
      dialogueIndex: 0,
      phase: 'player_choosing',
      messageHistory: [{ type: 'npc', text: firstDialogue.npcText, translation: firstDialogue.npcTranslation }],
      selectedOption: null,
      showTranslation: false,
      showReward: false,
    });
    transitionTo("dialogue");
  };

  const handleBack = () => {
    if (view === "welcome") {
      transitionTo("map");
      setSelectedCity(null);
    } else if (view === "explore") {
      transitionTo("welcome");
    } else if (view === "location") {
      transitionTo("explore");
      setSelectedAttraction(null);
    } else if (view === "dialogue") {
      transitionTo("location");
      setDialogueState(null);
    }
  };

  const getCityProgress = (city: City) => {
    const cityProgress = progress.explorationProgress[city.id];
    return cityProgress?.completedAttractions?.length || 0;
  };

  const isCityCompleted = (city: City) => {
    return getCityProgress(city) >= city.attractions.length;
  };

  return (
    <div className="min-h-screen pb-20 bg-gradient-to-b from-sky-100 via-emerald-50 to-amber-50">
      {/* Header badges */}
      {view === "map" && (
        <div className="sticky top-0 z-40 bg-white/80 backdrop-blur-sm border-b border-amber-100 px-4 py-3">
          <div className="flex items-center justify-between max-w-4xl mx-auto">
            <h1 className="text-lg font-bold text-indigo-900 flex items-center gap-2">
              <MapPin className="w-5 h-5 text-pink-500" />
              日本探険
            </h1>
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-1 bg-amber-100 px-3 py-1 rounded-full">
                <Coins className="w-4 h-4 text-amber-600" />
                <span className="text-sm font-bold text-amber-700">{progress.coins}</span>
              </div>
              <div className="flex items-center gap-1">
                {CITY_DATA.cities.filter(c => isCityCompleted(c)).slice(0, 5).map(city => (
                  <span key={city.id} className="text-lg" title={city.name}>{city.emoji}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      <div className={`transition-opacity duration-300 ${fadeIn ? "opacity-100" : "opacity-0"}`}>
        {/* Map View */}
        {view === "map" && (
          <div className="p-4 max-w-4xl mx-auto">
            <div className="text-center mb-6">
              <h2 className="text-2xl font-bold text-indigo-900 mb-2">🗾 日本地図</h2>
              <p className="text-sm text-gray-600">城市をクリックして探険を始めよう！</p>
            </div>

            {/* Japan Map */}
            <div className="relative bg-gradient-to-b from-sky-200 via-sky-100 to-emerald-100 rounded-3xl overflow-hidden shadow-xl border-4 border-sky-300 w-full max-w-2xl mx-auto" style={{ aspectRatio: "3/4", maxHeight: "calc(100vh - 140px)" }}>
              {/* Ocean decoration */}
              <div className="absolute inset-0 opacity-30">
                <div className="absolute top-10 left-10 w-20 h-1 bg-sky-400 rounded-full"></div>
                <div className="absolute top-20 right-20 w-16 h-1 bg-sky-400 rounded-full"></div>
                <div className="absolute bottom-20 left-16 w-24 h-1 bg-sky-400 rounded-full"></div>
              </div>

              {/* Japan Manga-Style SVG Map */}
              <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
                <defs>
                  <linearGradient id="landGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#86efac" />
                    <stop offset="50%" stopColor="#4ade80" />
                    <stop offset="100%" stopColor="#22c55e" />
                  </linearGradient>
                  <filter id="landShadow">
                    <feDropShadow dx="0.5" dy="0.5" stdDeviation="0.3" floodOpacity="0.2"/>
                  </filter>
                </defs>
                
                {/* Hokkaido - fish-shaped island in upper right */}
                <path d="M 70 8 Q 74 6 78 8 Q 82 10 84 14 Q 82 18 78 18 Q 74 16 72 14 Q 68 12 70 8 Z" 
                      fill="url(#landGradient)" stroke="#15803d" strokeWidth="0.4" filter="url(#landShadow)" />
                {/* Hokkaido detail - peninsula */}
                <path d="M 78 18 Q 80 20 78 22 Q 76 20 78 18 Z" 
                      fill="url(#landGradient)" stroke="#15803d" strokeWidth="0.3" />
                
                {/* Honshu - main island, long curved shape from NE to SW */}
                <path d="M 72 24 Q 76 26 74 30 Q 76 34 72 38 Q 74 42 70 46 Q 68 48 66 46 Q 64 44 62 46 Q 58 48 54 50 Q 50 52 46 54 Q 42 56 38 56 Q 34 58 30 60 Q 26 62 24 60 Q 22 58 24 56 Q 28 54 32 52 Q 36 50 40 48 Q 44 46 48 44 Q 52 42 56 40 Q 60 38 62 36 Q 64 34 66 30 Q 68 26 72 24 Z" 
                      fill="url(#landGradient)" stroke="#15803d" strokeWidth="0.4" filter="url(#landShadow)" />
                {/* Honshu - Noto Peninsula (central bump) */}
                <path d="M 56 40 Q 54 38 52 40 Q 54 42 56 40 Z" 
                      fill="url(#landGradient)" stroke="#15803d" strokeWidth="0.3" />
                {/* Honshu - Kii Peninsula (southern bump) */}
                <path d="M 48 54 Q 50 58 48 60 Q 46 58 48 54 Z" 
                      fill="url(#landGradient)" stroke="#15803d" strokeWidth="0.3" />
                
                {/* Shikoku - small island below Honshu's western part */}
                <path d="M 38 60 Q 42 58 46 60 Q 46 64 42 64 Q 38 62 38 60 Z" 
                      fill="url(#landGradient)" stroke="#15803d" strokeWidth="0.4" filter="url(#landShadow)" />
                
                {/* Kyushu - larger island in southwest */}
                <path d="M 20 58 Q 24 56 28 58 Q 30 62 28 66 Q 26 70 22 70 Q 18 68 18 64 Q 18 60 20 58 Z" 
                      fill="url(#landGradient)" stroke="#15803d" strokeWidth="0.4" filter="url(#landShadow)" />
                {/* Kyushu detail */}
                <path d="M 28 66 Q 30 68 28 70 Q 26 68 28 66 Z" 
                      fill="url(#landGradient)" stroke="#15803d" strokeWidth="0.3" />
                
                {/* Okinawa - small island far south */}
                <ellipse cx="30" cy="82" rx="3" ry="2" fill="url(#landGradient)" stroke="#15803d" strokeWidth="0.4" filter="url(#landShadow)" />
                {/* Okinawa smaller islands */}
                <circle cx="26" cy="78" r="1" fill="url(#landGradient)" stroke="#15803d" strokeWidth="0.2" />
                <circle cx="34" cy="86" r="0.8" fill="url(#landGradient)" stroke="#15803d" strokeWidth="0.2" />
              </svg>

              {/* City Markers */}
              {CITY_DATA.cities.map((city) => {
                const pos = CITY_POSITIONS[city.name];
                if (!pos) return null;
                const completed = isCityCompleted(city);
                const cityProgress = getCityProgress(city);
                const totalAttractions = city.attractions.length;

                return (
                  <button
                    key={city.id}
                    onClick={() => handleCityClick(city)}
                    className="absolute transform -translate-x-1/2 -translate-y-1/2 group"
                    style={{ top: pos.top, left: pos.left }}
                  >
                    <div className={`relative w-11 h-11 rounded-full flex items-center justify-center text-xl shadow-lg transition-all duration-300 group-hover:scale-125 ${
                      completed 
                        ? "bg-gradient-to-br from-amber-400 to-yellow-500 ring-2 ring-amber-300" 
                        : cityProgress > 0
                        ? "bg-gradient-to-br from-pink-400 to-rose-500 ring-2 ring-pink-300"
                        : "bg-gradient-to-br from-indigo-400 to-purple-500 ring-2 ring-indigo-300"
                    }`}>
                      <span className="drop-shadow-sm">{city.emoji}</span>
                      {/* Pulse animation */}
                      <div className={`absolute inset-0 rounded-full animate-ping ${
                        completed ? "bg-amber-400" : "bg-indigo-400"
                      } opacity-20`}></div>
                      {/* Completed star */}
                      {completed && (
                        <div className="absolute -top-1 -right-1 w-4 h-4 bg-yellow-400 rounded-full flex items-center justify-center">
                          <Star className="w-2.5 h-2.5 text-yellow-700 fill-yellow-700" />
                        </div>
                      )}
                    </div>
                    {/* City name */}
                    <div className="absolute top-full left-1/2 transform -translate-x-1/2 mt-1">
                      <span className="text-xs font-bold text-indigo-900 bg-white/80 px-1.5 py-0.5 rounded whitespace-nowrap shadow-sm">
                        {city.name}
                      </span>
                    </div>
                    {/* Progress indicator */}
                    {!completed && totalAttractions > 0 && (
                      <div className="absolute -bottom-3 left-1/2 transform -translate-x-1/2 w-8 h-1 bg-gray-200 rounded-full overflow-hidden">
                        <div 
                          className="h-full bg-gradient-to-r from-pink-400 to-rose-500 rounded-full"
                          style={{ width: `${(cityProgress / totalAttractions) * 100}%` }}
                        ></div>
                      </div>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Welcome View */}
        {view === "welcome" && selectedCity && (
          <div className="min-h-screen">
            {/* City Photo */}
            <div className="relative h-64 md:h-80 overflow-hidden">
              <img
                src={getCityPhotoById(selectedCity.id)}
                alt={selectedCity.name}
                className="w-full h-full object-cover"
                onError={(e) => {
                  const target = e.target as HTMLImageElement;
                  target.src = `https://placehold.co/1200x800/6366f1/ffffff?text=${encodeURIComponent(selectedCity.name)}`;
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent"></div>
              <button
                onClick={handleBack}
                className="absolute top-4 left-4 p-2 bg-white/80 rounded-full shadow-lg hover:bg-white transition-colors"
              >
                <ArrowLeft className="w-5 h-5 text-gray-700" />
              </button>
              <div className="absolute bottom-6 left-6 right-6">
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-3xl">{selectedCity.emoji}</span>
                  <span className="text-sm text-white/80 bg-white/20 px-2 py-0.5 rounded-full">{selectedCity.region}</span>
                </div>
                <h1 className="text-3xl md:text-4xl font-bold text-white drop-shadow-lg">
                  ようこそ、{selectedCity.name}へ！
                </h1>
              </div>
            </div>

            {/* City Intro */}
            <div className="p-6 max-w-2xl mx-auto">
              <div className="bg-white rounded-2xl shadow-lg p-6 mb-6">
                <h2 className="text-lg font-bold text-indigo-900 mb-3 flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-amber-500" />
                  {selectedCity.name}について
                </h2>
                <p className="text-gray-700 leading-relaxed">
                  {selectedCity.longIntro || selectedCity.intro}
                </p>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-2 gap-4 mb-6">
                <div className="bg-white rounded-xl p-4 shadow-md text-center">
                  <div className="text-2xl font-bold text-indigo-600">{selectedCity.attractions.length}</div>
                  <div className="text-sm text-gray-500">探索地点</div>
                </div>
                <div className="bg-white rounded-xl p-4 shadow-md text-center">
                  <div className="text-2xl font-bold text-pink-600">{getCityProgress(selectedCity)}</div>
                  <div className="text-sm text-gray-500">完了済み</div>
                </div>
              </div>

              {/* Explore Button */}
              <button
                onClick={handleExploreCity}
                className="w-full py-4 bg-gradient-to-r from-indigo-500 to-purple-600 text-white font-bold rounded-2xl shadow-lg hover:shadow-xl transition-all hover:scale-[1.02] flex items-center justify-center gap-2"
              >
                城市を探険する
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        )}

        {/* Explore View - Location Cards */}
        {view === "explore" && selectedCity && (
          <div className="p-4 max-w-2xl mx-auto">
            <div className="flex items-center gap-3 mb-6">
              <button
                onClick={handleBack}
                className="p-2 bg-white rounded-full shadow-md hover:bg-gray-50"
              >
                <ArrowLeft className="w-5 h-5 text-gray-700" />
              </button>
              <div>
                <h2 className="text-xl font-bold text-indigo-900 flex items-center gap-2">
                  <span className="text-2xl">{selectedCity.emoji}</span>
                  {selectedCity.name}
                </h2>
                <p className="text-sm text-gray-500">行きたい場所を選ぼう！</p>
              </div>
            </div>

            {/* Location Cards */}
            <div className="space-y-4">
              {selectedCity.attractions.map((attraction, index) => {
                const cityProgress = progress.explorationProgress[selectedCity.id];
                const isCompleted = cityProgress?.completedAttractions?.includes(attraction.name);
                const photo = getAttractionPhoto(selectedCity.id, attraction.name);

                return (
                  <button
                    key={index}
                    onClick={() => handleAttractionClick(attraction)}
                    className={`w-full text-left rounded-2xl overflow-hidden shadow-lg transition-all hover:shadow-xl hover:scale-[1.02] ${
                      isCompleted ? "opacity-80" : ""
                    }`}
                  >
                    <div className="relative h-40">
                      <img
                        src={photo}
                        alt={attraction.name}
                        className="w-full h-full object-cover"
                        onError={(e) => {
                          (e.target as HTMLImageElement).src = `https://placehold.co/800x600/6366f1/ffffff?text=${encodeURIComponent(attraction.name)}`;
                        }}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                      {isCompleted && (
                        <div className="absolute top-3 right-3 bg-green-500 text-white px-2 py-1 rounded-full text-xs font-bold flex items-center gap-1">
                          <Star className="w-3 h-3 fill-white" />
                          完了
                        </div>
                      )}
                      <div className="absolute bottom-3 left-3 right-3">
                        <h3 className="text-lg font-bold text-white">{attraction.name}</h3>
                        <span className="text-xs bg-white/20 text-white px-2 py-0.5 rounded-full">
                          {attraction.theme}
                        </span>
                      </div>
                    </div>
                    <div className="bg-white p-4">
                      <p className="text-sm text-gray-600">{attraction.intro}</p>
                      {!isCompleted && (
                        <div className="mt-3 flex items-center gap-2 text-indigo-600 font-bold text-sm">
                          前往探索 <ChevronRight className="w-4 h-4" />
                        </div>
                      )}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Location View */}
        {view === "location" && selectedCity && selectedAttraction && (
          <div className="min-h-screen">
            {/* Attraction Photo */}
            <div className="relative h-72 md:h-96 overflow-hidden">
              <img
                src={getAttractionPhoto(selectedCity.id, selectedAttraction.name)}
                alt={selectedAttraction.name}
                className="w-full h-full object-cover"
                onError={(e) => {
                  const target = e.target as HTMLImageElement;
                  target.src = `https://placehold.co/800x600/6366f1/ffffff?text=${encodeURIComponent(selectedAttraction.name)}`;
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent"></div>
              <button
                onClick={handleBack}
                className="absolute top-4 left-4 p-2 bg-white/80 rounded-full shadow-lg hover:bg-white"
              >
                <ArrowLeft className="w-5 h-5 text-gray-700" />
              </button>
              <div className="absolute bottom-6 left-6 right-6">
                <h1 className="text-2xl md:text-3xl font-bold text-white mb-2">{selectedAttraction.name}</h1>
                <span className="text-sm bg-white/20 text-white px-3 py-1 rounded-full">
                  {selectedAttraction.theme}
                </span>
              </div>
            </div>

            {/* Location Info */}
            <div className="p-6 max-w-2xl mx-auto">
              <div className="bg-white rounded-2xl shadow-lg p-6 mb-6">
                <p className="text-gray-700 leading-relaxed mb-4">
                  {selectedAttraction.longIntro || selectedAttraction.intro}
                </p>
              </div>

              {/* NPC Encounter Button */}
              {(() => {
                const locationDialogue = getLocationDialogue(selectedCity.id, selectedAttraction);
                const cityProgress = progress.explorationProgress[selectedCity.id];
                const isCompleted = cityProgress?.completedAttractions?.includes(selectedAttraction.name);
                const npc = getAttractionNPC(selectedCity.id, selectedAttraction.name);
                
                if (isCompleted) {
                  return (
                    <div className="text-center py-6">
                      <div className="text-4xl mb-2">✅</div>
                      <p className="text-gray-600 font-bold mb-4">この場所の探険は完了しました！</p>
                      <button
                        onClick={() => handleReplayDialogue()}
                        className="inline-flex items-center gap-2 bg-gradient-to-r from-indigo-500 to-purple-500 text-white px-6 py-3 rounded-full font-bold shadow-lg hover:shadow-xl hover:scale-105 transition-all"
                      >
                        <RotateCcw className="w-5 h-5" />
                        もう一度探険する
                      </button>
                    </div>
                  );
                }

                return (
                  <button
                    onClick={handleMeetNPC}
                    className="w-full py-4 bg-gradient-to-r from-pink-500 to-rose-600 text-white font-bold rounded-2xl shadow-lg hover:shadow-xl transition-all hover:scale-[1.02] flex items-center justify-center gap-3"
                  >
                    <span className="text-2xl">{npc.npcEmoji}</span>
                    <div className="text-left">
                      <div className="text-sm opacity-80">{npc.npcName}（{npc.npcRole}）が現れた！</div>
                      <div>对话を始める</div>
                    </div>
                    <ChevronRight className="w-5 h-5" />
                  </button>
                );
              })()}
            </div>
          </div>
        )}

        {/* Dialogue View - Manga Style - Fully Immersive with Message History */}
        {view === "dialogue" && dialogueState && selectedCity && selectedAttraction && (
          <div className="fixed inset-0 flex flex-col overflow-hidden pb-20">
            {/* Full-screen Background Image */}
            <div className="absolute inset-0">
              <img
                src={getAttractionPhoto(selectedCity.id, selectedAttraction.name)}
                alt={selectedAttraction.name}
                className="w-full h-full object-cover"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = `https://placehold.co/800x600/6366f1/ffffff?text=${encodeURIComponent(selectedAttraction.name)}`;
                }}
              />
              {/* Gradient overlay: darker at bottom for text readability */}
              <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/20 to-black/80"></div>
            </div>

            {/* Top bar */}
            <div className="relative z-20 flex items-center justify-between p-4">
              <span className="text-white font-bold bg-black/50 backdrop-blur-sm px-4 py-2 rounded-full text-sm shadow-lg">
                📍 {selectedAttraction.name}
              </span>
              <div className="flex items-center gap-2">
                <span className="text-white bg-black/50 backdrop-blur-sm px-3 py-1.5 rounded-full text-xs font-medium shadow-lg">
                  对话 {dialogueState.dialogueIndex + 1}/{dialogueState.locationDialogue.dialogues.length}
                </span>
                <button
                  onClick={handleBack}
                  className="p-2 bg-white/90 rounded-full shadow-lg hover:bg-white transition-colors"
                >
                  <X className="w-5 h-5 text-gray-700" />
                </button>
              </div>
            </div>

            {/* Dialogue Area - Split into NPC messages (scrollable) and Player choices (fixed) */}
            <div className="relative z-10 flex-1 flex flex-col overflow-hidden">
              {!dialogueState.showReward ? (
                <>
                  {/* Upper part: NPC dialogue area - scrollable */}
                  <div ref={dialogueContainerRef} className="flex-1 overflow-y-auto p-4 space-y-3" id="dialogue-history">
                    {dialogueState.messageHistory.map((msg, index) => {
                      const isLast = index === dialogueState.messageHistory.length - 1;
                      const isNpc = msg.type === 'npc';
                      const isPlayer = msg.type === 'player';
                      const isResponse = msg.type === 'response';
                      
                      if (isNpc || isResponse) {
                        // NPC message (left aligned) - Avatar + Bubble in same row
                        const npc = getAttractionNPC(selectedCity.id, selectedAttraction.name);
                        return (
                          <div key={index} className={`flex items-start gap-2 ${isLast ? 'animate-slide-in-left' : ''}`}>
                            <div className="flex-shrink-0 w-9 h-9 bg-white rounded-full flex items-center justify-center text-xl shadow-xl border-2 border-white/80">
                              {npc.npcEmoji}
                            </div>
                            <div className={`max-w-[70%] ${isResponse ? 'bg-green-100/95 border border-green-200/50' : 'bg-white/95'} backdrop-blur-md rounded-[18px] px-4 py-3 shadow-xl`}>
                              <p className={`text-sm leading-relaxed font-medium ${isResponse ? 'text-green-800' : 'text-gray-800'}`}>{msg.text}</p>
                              {dialogueState.showTranslation && (
                                <p className={`text-xs mt-1 ${isResponse ? 'text-green-600/80' : 'text-gray-500'}`}>{msg.translation}</p>
                              )}
                            </div>
                          </div>
                        );
                      } else if (isPlayer) {
                        // Player message (right aligned) - Bubble + Avatar in same row
                        return (
                          <div key={index} className={`flex items-start gap-2 justify-end ${isLast ? 'animate-slide-in-right' : ''}`}>
                            <div className="max-w-[70%] bg-gradient-to-r from-indigo-500/95 to-purple-600/95 backdrop-blur-md rounded-[18px] px-4 py-3 shadow-xl">
                              <p className="text-white text-sm font-medium">{msg.text}</p>
                              {dialogueState.showTranslation && (
                                <p className="text-white/70 text-xs mt-1">{msg.translation}</p>
                              )}
                            </div>
                            <div className="flex-shrink-0 w-9 h-9 bg-white rounded-full flex items-center justify-center text-lg shadow-xl border-2 border-white/80">
                              
                            </div>
                          </div>
                        );
                      }
                      return null;
                    })}
                  </div>

                  {/* Lower part: Player choices area - fixed, not scrollable */}
                  <div className="flex-shrink-0 bg-white/95 backdrop-blur-md border-t-2 border-black/10 shadow-lg min-h-[120px]">
                    {/* Translation toggle */}
                    <div className="flex justify-center pt-3 pb-2">
                      <button
                        onClick={() => setDialogueState({ ...dialogueState, showTranslation: !dialogueState.showTranslation })}
                        className="px-4 py-1.5 bg-indigo-100 rounded-full text-indigo-700 text-xs font-medium hover:bg-indigo-200 transition-colors"
                      >
                        {dialogueState.showTranslation ? '🈳 翻訳を隠す' : '🈳 翻訳を表示'}
                      </button>
                    </div>

                    {/* Options - only show when in player_choosing phase */}
                    {dialogueState.phase === 'player_choosing' && (
                      <div className="px-4 pb-6 pt-2 space-y-2">
                        {dialogueState.locationDialogue.dialogues[dialogueState.dialogueIndex].options.map((option, index) => (
                          <button
                            key={index}
                            onClick={() => handleDialogueOption(index)}
                            className="w-full text-right rounded-2xl rounded-br-sm px-4 py-3 shadow-lg transition-all hover:scale-[1.02] active:scale-95 bg-gradient-to-r from-indigo-500 to-purple-600 text-white animate-slide-in-right"
                            style={{ animationDelay: `${index * 100}ms` }}
                          >
                            <p className="font-medium text-sm">{option.text}</p>
                            {dialogueState.showTranslation && (
                              <p className="text-white/70 text-xs mt-1">{option.translation}</p>
                            )}
                            {option.wordLearned && (
                              <div className="mt-1 flex items-center justify-end gap-1 text-amber-200 text-xs">
                                <span>📖</span>
                                <span>{option.wordLearned.word}（{option.wordLearned.meaning}）</span>
                              </div>
                            )}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                </>
              ) : (
                /* Reward Screen - Floating on background */
                <div className="flex-1 flex items-center justify-center p-4">
                  <div className="bg-white/95 backdrop-blur-xl rounded-3xl p-6 shadow-2xl animate-scale-in mx-auto max-w-sm">
                    <div className="text-center">
                      <div className="text-5xl mb-4 animate-bounce">🎉</div>
                      <h3 className="text-2xl font-bold text-gray-800 mb-2">素晴らしい！</h3>
                      <p className="text-gray-600 mb-6">探険が完了しました！</p>
                      
                      <div className="flex items-center justify-center gap-6 mb-6">
                        <div className="bg-amber-100 rounded-xl p-4 shadow-md">
                          <Coins className="w-8 h-8 text-amber-600 mx-auto mb-1" />
                          <div className="text-amber-700 font-bold">+{dialogueState.locationDialogue.rewardCoins}</div>
                          <div className="text-gray-500 text-xs">コイン</div>
                        </div>
                        <div className="bg-purple-100 rounded-xl p-4 shadow-md">
                          <Star className="w-8 h-8 text-purple-600 mx-auto mb-1" />
                          <div className="text-purple-700 font-bold">+{dialogueState.locationDialogue.rewardExp}</div>
                          <div className="text-gray-500 text-xs">経験値</div>
                        </div>
                      </div>

                      <div className="flex gap-3">
                        <button
                          onClick={handleReplayDialogue}
                          className="flex-1 py-4 bg-gradient-to-r from-amber-400 to-orange-500 text-white font-bold rounded-2xl shadow-lg hover:shadow-xl transition-shadow active:scale-95"
                        >
                          もう一度
                        </button>
                        <button
                          onClick={handleFinishDialogue}
                          className="flex-1 py-4 bg-gradient-to-r from-indigo-500 to-purple-600 text-white font-bold rounded-2xl shadow-lg hover:shadow-xl transition-shadow active:scale-95"
                        >
                          続ける
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
