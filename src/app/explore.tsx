import React from "react";
import { SafeAreaView, ScrollView, StatusBar, StyleSheet, Text, View } from "react-native";
import { clubsByTier, getProgress, useVerdaoQuest } from "./_layout";

const GREEN = "#00ff75";
export default function ExploreScreen() {
    const { athletes, athleteKey } = useVerdaoQuest();
    const athlete = athletes[athleteKey];
    let earned = 0;
  for (let i = 0; i < athlete.missoes.length; i++) {
    if (athlete.missoes[i].validada) {
          earned = earned + athlete.missoes[i].xp;
    }
  }

  let penalties = 0;
  for (let i = 0; i < athlete.punicoes.length; i++) {
    penalties = penalties + athlete.punicoes[i].desconto;
  }
  const level = getProgress(Math.max(0, earned - penalties)).level;
  const tier = level <= 3 ? "iniciante" : level <= 6 ? "intermediario" : level <= 10 ? "avancado" : "elite";
    const clubs = [...clubsByTier[tier]].sort(() => Math.random() - 0.5).slice(0, 3);

  return (
    <SafeAreaView style={styles.safe}>
         <StatusBar barStyle="light-content" />
      <ScrollView contentContainerStyle={styles.page}>
          <Text style={styles.heading}>CENTRAL DE EXPLORAÇÃO</Text>
        <Text style={styles.sub}>OLHEIROS, PROGRESSÃO E CÓDIGO DISCIPLINAR</Text>
         <View style={styles.card}>
          <Text style={styles.title}>🏟️ OLHEIROS DE OLHO</Text>
            <Text style={styles.description}>Clubes observando seu nível de experiência atual:</Text>
             {clubs.map(club => <View key={club.nome} style={styles.club}><Text style={styles.clubName}>{club.nome}</Text><Text style={styles.league}>{club.liga}</Text></View>)}
          <Text style={styles.note}>A lista é demonstrativa e muda conforme a faixa de nível.</Text>
         </View>
            <View style={styles.card}>
          <Text style={styles.title}>CÓDIGO DISCIPLINAR</Text>
              <Text style={styles.description}>Infrações registradas descontam XP automaticamente:</Text>
           {[
            ["Cartão Amarelo", "-30 XP"], ["Cartão Vermelho", "-90 XP"],
            ["Gol Contra (Normal)", "-120 XP"], ["Gol Contra (Decisão)", "-200 XP"],
             ].map(([name, value]) => <View key={name} style={styles.rule}><Text style={styles.ruleName}>{name}</Text><Text style={styles.negative}>{value}</Text></View>)}
             </View>
        <View style={styles.card}>
            <Text style={styles.title}>REGISTROS NA SUA SÚMULA</Text>
            {athlete.punicoes.length === 0
            ? <Text style={styles.empty}>Nenhuma infração registrada.</Text>
            : athlete.punicoes.map((p, i) => <View key={`${p.motivo}-${i}`} style={styles.penalty}><Text style={styles.penaltyText}>{p.motivo}</Text><Text style={styles.negative}>-{p.desconto} XP</Text></View>)}
          </View>
          <Text style={styles.footer}>VERDÃO QUEST • TEMPORADA 2026</Text>
      </ScrollView>
      </SafeAreaView>
  );
}
const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: "#0d0d0d" },
   page: { padding: 17, paddingBottom: 35, gap: 16 },
      heading: { color: "#fff", fontWeight: "900", fontSize: 21, letterSpacing: 0.7 },
  sub: { color: GREEN, fontSize: 10, fontWeight: "900", letterSpacing: 0.8, marginTop: -10 },
     card: { backgroundColor: "rgba(10,23,15,0.97)", borderWidth: 1, borderColor: "#006437", borderRadius: 10, padding: 17 },
  title: { color: GREEN, fontSize: 15, fontWeight: "900", marginBottom: 7 },
      description: { color: "#a8c9b4", fontSize: 12, lineHeight: 18, marginBottom: 12 },
   club: { backgroundColor: "#08120c", borderWidth: 1, borderColor: "#234c32", borderRadius: 6, padding: 12, marginBottom: 8, flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
        clubName: { color: "#fff", fontSize: 13, fontWeight: "800", flexShrink: 1 },
    league: { color: GREEN, fontSize: 10, fontWeight: "900", marginLeft: 8 },
      note: { color: "#718c7a", fontSize: 10, marginTop: 3 },
  rule: { flexDirection: "row", justifyContent: "space-between", paddingVertical: 10, borderBottomWidth: 1, borderBottomColor: "#183022" },
    ruleName: { color: "#c2d6ca", fontSize: 12 },
      negative: { color: "#ff7777", fontWeight: "900", fontSize: 12 },
    empty: { color: "#6b8f79", fontStyle: "italic", fontSize: 12 },
        penalty: { backgroundColor: "#08120c", borderWidth: 1, borderColor: "#3a2929", borderRadius: 5, padding: 10, marginTop: 7, flexDirection: "row", justifyContent: "space-between" },
    penaltyText: { color: "#ff9999", fontSize: 11, flex: 1, marginRight: 8 },
      footer: { color: "#a8c9b4", textAlign: "center", fontSize: 9, letterSpacing: 1, paddingVertical: 15 },
});
