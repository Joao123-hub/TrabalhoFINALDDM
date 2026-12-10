import React, { createContext, useContext, useState } from "react";
import { Tabs } from "expo-router";

export type AthleteKey = "goleiro" | "zagueiro" | "meia" | "atacante";
export type Competition = "todos" | "brasileirao" | "libertadores" | "copadobrasil";

export type Mission = {
  id: number;
  camp: Exclude<Competition, "todos">;
  campNome: string;
  titulo: string;
  dificuldade: "Fácil" | "Média" | "Difícil";
  xp: number;
  validada: boolean;
};

type Penalty = { motivo: string; desconto: number };
type Athlete = {
  nome: string;
  posicao: string;
  avatar: string;
  punicoes: Penalty[];
  missoes: Mission[];
};

const initialAthletes: Record<AthleteKey, Athlete> = {
  goleiro: {
    nome: "Weverton", posicao: "GOLEIRO • CAMISA 21", avatar: "🧤",
    punicoes: [{ motivo: "Cartão Amarelo (Cera)", desconto: 30 }],
    missoes: [
      { id: 1, camp: "brasileirao", campNome: "BRASILEIRÃO", titulo: "Realizar saída de bola limpa sob pressão", dificuldade: "Fácil", xp: 80, validada: false },
      { id: 2, camp: "brasileirao", campNome: "BRASILEIRÃO", titulo: "Terminar o jogo sem sofrer gols (Clean Sheet)", dificuldade: "Média", xp: 150, validada: false },
        { id: 3, camp: "brasileirao", campNome: "BRASILEIRÃO", titulo: "Fazer pelo menos 4 defesas difíceis na partida", dificuldade: "Média", xp: 160, validada: false },
        { id: 4, camp: "libertadores", campNome: "LIBERTADORES", titulo: "Defender uma cobrança de pênalti", dificuldade: "Difícil", xp: 350, validada: false },
      { id: 5, camp: "libertadores", campNome: "LIBERTADORES", titulo: "Manter 100% de aproveitamento nas bolas aéreas", dificuldade: "Média", xp: 180, validada: false },
          { id: 6, camp: "libertadores", campNome: "LIBERTADORES", titulo: "Não sofrer gols jogando fora de casa", dificuldade: "Difícil", xp: 290, validada: false },
      { id: 7, camp: "copadobrasil", campNome: "COPA DO BRASIL", titulo: "Acertar 85% dos lançamentos longos", dificuldade: "Fácil", xp: 90, validada: false },
        { id: 8, camp: "copadobrasil", campNome: "COPA DO BRASIL", titulo: "Ser eleito o melhor em campo na classificação", dificuldade: "Difícil", xp: 320, validada: false },
    ],
  },
   zagueiro: {
     nome: "Gustavo Gómez", posicao: "ZAGUEIRO • CAPITÃO", avatar: "🛡️",
    punicoes: [
      { motivo: "Cartão Amarelo (Falta tática)", desconto: 30 },
      { motivo: "Cartão Vermelho (Libertadores)", desconto: 90 },
      ],
    missoes: [
        { id: 9, camp: "brasileirao", campNome: "BRASILEIRÃO", titulo: "Vencer 6 duelos aéreos defensivos", dificuldade: "Fácil", xp: 90, validada: false },
        { id: 10, camp: "brasileirao", campNome: "BRASILEIRÃO", titulo: "Terminar a partida sem cometer nenhuma falta", dificuldade: "Média", xp: 160, validada: false },
       { id: 11, camp: "brasileirao", campNome: "BRASILEIRÃO", titulo: "Acertar 92% dos passes na construção", dificuldade: "Fácil", xp: 85, validada: false },
        { id: 12, camp: "libertadores", campNome: "LIBERTADORES", titulo: "Marcar um gol de cabeça em escanteio", dificuldade: "Difícil", xp: 330, validada: false },
      { id: 13, camp: "libertadores", campNome: "LIBERTADORES", titulo: "Bloquear 3 finalizações dentro da área", dificuldade: "Média", xp: 190, validada: false },
          { id: 14, camp: "copadobrasil", campNome: "COPA DO BRASIL", titulo: "Realizar 5 desarmes limpos no jogo", dificuldade: "Média", xp: 150, validada: false },
        { id: 15, camp: "copadobrasil", campNome: "COPA DO BRASIL", titulo: "Garantir classificação sem sofrer gols", dificuldade: "Difícil", xp: 280, validada: false },
    ],
  },
  meia: {
    nome: "Raphael Veiga", posicao: "MEIA-ATACANTE • CAMISA 23", avatar: "🎯",
    punicoes: [],
    missoes: [
        { id: 16, camp: "brasileirao", campNome: "BRASILEIRÃO", titulo: "Criar 3 chances claras de gol na partida", dificuldade: "Média", xp: 150, validada: false },
        { id: 17, camp: "brasileirao", campNome: "BRASILEIRÃO", titulo: "Converter cobrança de pênalti", dificuldade: "Fácil", xp: 100, validada: false },
         { id: 18, camp: "brasileirao", campNome: "BRASILEIRÃO", titulo: "Marcar 1 gol e dar 1 assistência no mesmo jogo", dificuldade: "Difícil", xp: 340, validada: false },
       { id: 19, camp: "libertadores", campNome: "LIBERTADORES", titulo: "Marcar um gol de falta ou de fora da área", dificuldade: "Difícil", xp: 360, validada: false },
      { id: 20, camp: "libertadores", campNome: "LIBERTADORES", titulo: "Dar 2 assistências na fase de grupos", dificuldade: "Média", xp: 210, validada: false },
       { id: 21, camp: "copadobrasil", campNome: "COPA DO BRASIL", titulo: "Acertar 90% dos passes no terço final", dificuldade: "Fácil", xp: 95, validada: false },
        { id: 22, camp: "copadobrasil", campNome: "COPA DO BRASIL", titulo: "Marcar gol decisivo no mata-mata", dificuldade: "Difícil", xp: 310, validada: false },
    ],
  },
  atacante: {
    nome: "Estêvão", posicao: "ATACANTE • CAMISA 41", avatar: "⚽",
    punicoes: [{ motivo: "Cartão Amarelo (Reclamação)", desconto: 30 }],
    missoes: [
      { id: 23, camp: "brasileirao", campNome: "BRASILEIRÃO", titulo: "Finalizar 4 vezes no alvo", dificuldade: "Fácil", xp: 95, validada: false },
       { id: 24, camp: "brasileirao", campNome: "BRASILEIRÃO", titulo: "Fazer 2 gols (Doblete) no Allianz Parque", dificuldade: "Difícil", xp: 360, validada: false },
         { id: 25, camp: "brasileirao", campNome: "BRASILEIRÃO", titulo: "Completar 6 dribles certos na partida", dificuldade: "Média", xp: 160, validada: false },
        { id: 26, camp: "libertadores", campNome: "LIBERTADORES", titulo: "Decidir partida eliminatória com gol ou assistência", dificuldade: "Difícil", xp: 400, validada: false },
      { id: 27, camp: "libertadores", campNome: "LIBERTADORES", titulo: "Sofrer um pênalti em jogada individual", dificuldade: "Média", xp: 180, validada: false },
        { id: 28, camp: "copadobrasil", campNome: "COPA DO BRASIL", titulo: "Fazer 1 gol nos primeiros 20 minutos de jogo", dificuldade: "Média", xp: 190, validada: false },
       { id: 29, camp: "copadobrasil", campNome: "COPA DO BRASIL", titulo: "Participar diretamente de 3 gols na eliminatória", dificuldade: "Difícil", xp: 380, validada: false },
    ],
  },
};

export const clubsByTier = {
    iniciante: [{ nome: "Guarani FC", liga: "Série B" }, { nome: "Ponte Preta", liga: "Série B" }, { nome: "Novorizontino", liga: "Série B" }, { nome: "Mirassol", liga: "Série A" }, { nome: "Ituano", liga: "Série C" }],
    intermediario: [{ nome: "Red Bull Bragantino", liga: "Série A" }, { nome: "Athletico-PR", liga: "Série A" }, { nome: "Bahia", liga: "Série A" }, { nome: "Sporting CP", liga: "Portugal" }, { nome: "Benfica", liga: "Portugal" }],
    avancado: [{ nome: "West Ham", liga: "Premier League" }, { nome: "Brighton", liga: "Premier League" }, { nome: "Real Betis", liga: "La Liga" }, { nome: "Atalanta", liga: "Serie A Itália" }, { nome: "Monaco", liga: "Ligue 1" }],
   elite: [{ nome: "Real Madrid", liga: "La Liga" }, { nome: "Manchester City", liga: "Premier League" }, { nome: "Chelsea", liga: "Premier League" }, { nome: "Arsenal", liga: "Premier League" }, { nome: "Bayern de Munique", liga: "Bundesliga" }],
};

export function getProgress(xp: number) {
  const safeXp = Math.max(0, xp);
  let level = 1, remaining = safeXp, nextCost = 100;
    while (remaining >= nextCost) { remaining -= nextCost; level++; nextCost += 75; }
    return { level, xpInLevel: remaining, nextCost, totalXp: safeXp };
}
export function getRank(level: number) {
    const ranks = ["FERRO I","FERRO II","FERRO III","BRONZE I","BRONZE II","BRONZE III","PRATA I","PRATA II","PRATA III","OURO I","OURO II","OURO III","PLATINA I","PLATINA II","PLATINA III","DIAMANTE I","DIAMANTE II","DIAMANTE III","ASCENDENTE I","ASCENDENTE II","ASCENDENTE III","IMORTAL I","IMORTAL II","IMORTAL III","RADIANTE"];
  return ranks[Math.min(level - 1, ranks.length - 1)];
}

  type AppContextType = {
  athletes: Record<AthleteKey, Athlete>;
    athleteKey: AthleteKey;
  setAthleteKey: (key: AthleteKey) => void;
  loggedIn: boolean;
  setLoggedIn: (value: boolean) => void;
  completeMission: (id: number) => void;
};
const AppContext = createContext<AppContextType | null>(null);
export function useVerdaoQuest() {
    const value = useContext(AppContext);
    if (!value) throw new Error("useVerdaoQuest deve ser usado dentro do provider.");
  return value;
}
export default function RootLayout() {
    const [athletes, setAthletes] = useState(initialAthletes);
    const [athleteKey, setAthleteKey] = useState<AthleteKey>("goleiro");
    const [loggedIn, setLoggedIn] = useState(false);
  const completeMission = (id: number) => {
       setAthletes(current => {
      const copy = { ...current, [athleteKey]: { ...current[athleteKey], missoes: current[athleteKey].missoes.map(m => m.id === id ? { ...m, validada: true } : m) } };
       return copy;
    });
    };
  const contextValue = { athletes, athleteKey, setAthleteKey, loggedIn, setLoggedIn, completeMission };
  return (
        <AppContext.Provider value={contextValue}>
      <Tabs screenOptions={{
           headerShown: false,
        tabBarStyle: { backgroundColor: "#0a170f", borderTopColor: "#006437", height: 62, paddingTop: 7, paddingBottom: 7 },
          tabBarActiveTintColor: "#00ff75",
              tabBarInactiveTintColor: "#8eaa98",
        tabBarLabelStyle: { fontWeight: "800", fontSize: 11 },
        }}>
        <Tabs.Screen name="index" options={{ title: "PAINEL", tabBarLabel: "PAINEL" }} />
         <Tabs.Screen name="explore" options={{ title: "EXPLORAR", tabBarLabel: "EXPLORAR" }} />
          </Tabs>
    </AppContext.Provider>
  );
} 
