import React, { useState } from "react";
import {
  ActivityIndicator, Alert, Modal, Pressable, SafeAreaView, ScrollView,
  StatusBar, StyleSheet, Text, TextInput, View,
} from "react-native";
import { AthleteKey, Competition, getProgress, getRank, useVerdaoQuest } from "./_layout";

const GREEN = "#00ff75";
const athleteOptions: { key: AthleteKey; label: string }[] = [
   { key: "goleiro", label: "Weverton • Goleiro" },
     { key: "zagueiro", label: "Gustavo Gómez • Zagueiro" },
      { key: "meia", label: "Raphael Veiga • Meia" },
    { key: "atacante", label: "Estêvão • Atacante" },
];
const filters: { key: Competition; label: string }[] = [
     { key: "todos", label: "TODAS" },
    { key: "brasileirao", label: "BRASILEIRÃO" },
      { key: "libertadores", label: "LIBERTADORES" },
    { key: "copadobrasil", label: "COPA DO BRASIL" },
];

function Card({ children, style }: { children: React.ReactNode; style?: any }) {
  return <View style={[styles.card, style]}>{children}</View>;
}
function SmallLabel({ children }: { children: React.ReactNode }) {
  return <Text style={styles.smallLabel}>{children}</Text>;
}

export default function IndexScreen() {
  const { athletes, athleteKey, setAthleteKey, loggedIn, setLoggedIn, completeMission } = useVerdaoQuest();
      const [filter, setFilter] = useState<Competition>("todos");
      const [login, setLogin] = useState("");
    const [password, setPassword] = useState("");
    const [modalVisible, setModalVisible] = useState(false);
    const [analysing, setAnalysing] = useState(false);
      const [pendingMission, setPendingMission] = useState<number | null>(null);

      const athlete = athletes[athleteKey];
  const totalXp = athlete.missoes.filter(m => m.validada).reduce((sum, m) => sum + m.xp, 0);
  const penalties = athlete.punicoes.reduce((sum, p) => sum + p.desconto, 0);
   const progress = getProgress(Math.max(0, totalXp - penalties));
      const validated = athlete.missoes.filter(m => m.validada).length;
   const visibleMissions = athlete.missoes.filter(m => filter === "todos" || m.camp === filter);

  const enter = () => {
    if (!login.trim() || !password.trim()) {
      Alert.alert("Campos obrigatórios", "Preencha o login e a senha para entrar.");
      return;
    }
    setLoggedIn(true);
    setFilter("todos");
  };
  const startMission = (id: number) => {
    setPendingMission(id);
    setAnalysing(true);
    setModalVisible(true);
    setTimeout(() => {
      completeMission(id);
      setAnalysing(false);
    }, 1400);
  };
  const closeModal = () => { setModalVisible(false); setPendingMission(null); };

  if (!loggedIn) {
    return (
      <SafeAreaView style={styles.safe}>
            <StatusBar barStyle="light-content" />
        <ScrollView contentContainerStyle={styles.loginPage} keyboardShouldPersistTaps="handled">
             <Card style={styles.loginCard}>
            <Text style={styles.brand}>VERDÃO QUEST</Text>
               <Text style={styles.subtitle}>ACESSO RESTRITO AO ELENCO • TEMPORADA 2026</Text>
            <SmallLabel>SELECIONE SEU PERFIL</SmallLabel>
               {athleteOptions.map(option => (
                  <Pressable key={option.key} onPress={() => setAthleteKey(option.key)} style={[styles.selectOption, athleteKey === option.key && styles.optionSelected]}>
                  <Text style={[styles.optionText, athleteKey === option.key && { color: GREEN }]}>{option.label}</Text>
                   <Text style={{ color: GREEN }}>{athleteKey === option.key ? "●" : "○"}</Text>
              </Pressable>
            ))}
                <SmallLabel>E-MAIL OU REGISTRO CBF</SmallLabel>
                  <TextInput value={login} onChangeText={setLogin} placeholder="Digite seu login" placeholderTextColor="#6f8c79" autoCapitalize="none" style={styles.input} />
            <SmallLabel>SENHA</SmallLabel>
               <TextInput value={password} onChangeText={setPassword} placeholder="Digite sua senha" placeholderTextColor="#6f8c79" secureTextEntry style={styles.input} />
              <Pressable style={styles.primaryButton} onPress={enter}><Text style={styles.buttonText}>ENTRAR NO PAINEL</Text></Pressable>
            <Text style={styles.orText}>OU ENTRE COM</Text>
                 <View style={styles.socialRow}>
              <Pressable style={styles.socialButton} onPress={() => { setLogin("acesso-google"); setPassword("demo"); setLoggedIn(true); }}><Text style={styles.socialText}>GOOGLE</Text></Pressable>
              <Pressable style={styles.socialButton} onPress={() => { setLogin("acesso-facebook"); setPassword("demo"); setLoggedIn(true); }}><Text style={styles.socialText}>FACEBOOK</Text></Pressable>
               </View>
            <Text style={styles.demoNote}>Acesso demonstrativo: não há autenticação real configurada.</Text>
              </Card>
        </ScrollView>
      </SafeAreaView>
    );
  }

  return (
      <SafeAreaView style={styles.safe}>
          <StatusBar barStyle="light-content" />
      <View style={styles.header}>
                <View><Text style={styles.headerTitle}>VERDÃO QUEST</Text><Text style={styles.headerSub}>PAINEL DE METAS E DESEMPENHO</Text></View>
           <Pressable onPress={() => setLoggedIn(false)} style={styles.logout}><Text style={styles.logoutText}>SAIR</Text></Pressable>
         </View>
         <ScrollView contentContainerStyle={styles.page} showsVerticalScrollIndicator={false}>
           <Card style={styles.profileCard}>
                  <View style={styles.avatar}><Text style={{ fontSize: 34 }}>{athlete.avatar}</Text></View>
              <Text style={styles.playerName}>{athlete.nome}</Text>
              <Text style={styles.subtitle}>{athlete.posicao}</Text>
          <View style={styles.rankBox}>
                <Text style={styles.rank}>{getRank(progress.level)}</Text>
              <Text style={styles.muted}>NÍVEL <Text style={{ color: "#fff", fontWeight: "900" }}>{progress.level}</Text></Text>
             </View>
          <View style={styles.xpHeader}><Text style={styles.muted}>XP NÍVEL</Text><Text style={styles.muted}>{progress.xpInLevel} / {progress.nextCost} XP</Text></View>
              <View style={styles.progressTrack}><View style={[styles.progressFill, { width: `${Math.min(100, (progress.xpInLevel / progress.nextCost) * 100)}%` }]} /></View>
                <Text style={styles.totalXp}>Total acumulado: <Text style={{ color: "#fff", fontWeight: "800" }}>{progress.totalXp}</Text> XP</Text>
          <View style={styles.statsRow}>
                 <View><Text style={styles.statNumber}>{athlete.missoes.length - validated}</Text><Text style={styles.statLabel}>PENDENTES</Text></View>
            <View><Text style={[styles.statNumber, { color: GREEN }]}>{validated}</Text><Text style={styles.statLabel}>VALIDADAS</Text></View>
                <View><Text style={styles.statNumber}>{athlete.missoes.length}</Text><Text style={styles.statLabel}>TOTAL</Text></View>
            </View>
           </Card>

        <Card>
              <Text style={styles.sectionTitle}>MISSÕES DA COMISSÃO TÉCNICA</Text>
                 <Text style={styles.subtitle}>SELECIONE A COMPETIÇÃO PARA FILTRAR</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.filterRow}>
            {filters.map(item => <Pressable key={item.key} onPress={() => setFilter(item.key)} style={[styles.filterButton, filter === item.key && styles.filterActive]}><Text style={styles.filterText}>{item.label}</Text></Pressable>)}
              </ScrollView>
          {visibleMissions.map(mission => (
            <View key={mission.id} style={[styles.mission, mission.validada && styles.missionDone]}>
              <View style={styles.missionTop}><Text style={styles.missionCamp}>{mission.campNome}</Text><Text style={styles.missionXp}>+{mission.xp} XP</Text></View>
                         <Text style={styles.missionTitle}>{mission.titulo}</Text>
                  <Text style={styles.muted}>Dificuldade: {mission.dificuldade}</Text>
              <Pressable disabled={mission.validada} onPress={() => startMission(mission.id)} style={[styles.missionButton, mission.validada && styles.missionButtonDone]}>
                       <Text style={[styles.buttonText, mission.validada && { color: GREEN }]}>{mission.validada ? "VALIDADO COM SUCESSO" : "CONCLUIR MISSÃO"}</Text>
              </Pressable>
            </View>
          ))}
        </Card>
           <Text style={styles.footer}>SOCIEDADE ESPORTIVA PALMEIRAS • SISTEMA INTERNO DE METAS 2026</Text>
      </ScrollView>

      <Modal visible={modalVisible} transparent animationType="fade" onRequestClose={closeModal}>
        <View style={styles.modalBackdrop}>
             <Card style={styles.modalCard}>
            {analysing ? <>
                    <ActivityIndicator size="large" color={GREEN} />
               <Text style={styles.modalTitle}>ANALISANDO DESEMPENHO...</Text>
              <Text style={styles.subtitle}>A comissão técnica está conferindo os dados da partida.</Text>
            </> : <>
              <Text style={[styles.modalTitle, { color: GREEN }]}>VALIDADO COM SUCESSO!</Text>
                 <Text style={styles.subtitle}>Sua meta foi confirmada pelos analistas.</Text>
              <Text style={styles.gainedXp}>+{athlete.missoes.find(m => m.id === pendingMission)?.xp ?? 0} XP</Text>
                 <Pressable style={styles.primaryButton} onPress={closeModal}><Text style={styles.buttonText}>CONTINUAR</Text></Pressable>
            </>}
          </Card>
          </View>
      </Modal>
        </SafeAreaView>
  );
}

const styles = StyleSheet.create({
      safe: { flex: 1, backgroundColor: "#0d0d0d" },
       page: { padding: 16, paddingBottom: 30, gap: 16 },
      loginPage: { flexGrow: 1, justifyContent: "center", padding: 20 },
       card: { backgroundColor: "rgba(10,23,15,0.97)", borderWidth: 1, borderColor: "#006437", borderRadius: 12, padding: 18, shadowColor: "#000", shadowOpacity: 0.35, shadowRadius: 10, elevation: 5 },
       loginCard: { width: "100%", maxWidth: 460, alignSelf: "center", padding: 22 },
       brand: { color: "#fff", fontSize: 28, fontWeight: "900", textAlign: "center", letterSpacing: 1.5 },
       subtitle: { color: "#a8c9b4", fontSize: 11, letterSpacing: 0.7, marginTop: 5, marginBottom: 12, textAlign: "center" },
       smallLabel: { color: GREEN, fontSize: 11, fontWeight: "900", letterSpacing: 0.7, marginTop: 13, marginBottom: 7 },
         selectOption: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", backgroundColor: "#08120c", borderWidth: 1, borderColor: "#234c32", borderRadius: 6, padding: 11, marginBottom: 6 },
       optionSelected: { borderColor: GREEN, backgroundColor: "#0b2415" },
      optionText: { color: "#e9f3ed", fontSize: 13, fontWeight: "700" },
     input: { backgroundColor: "#08120c", borderWidth: 1, borderColor: "#234c32", borderRadius: 6, color: "#fff", paddingHorizontal: 12, paddingVertical: 11, fontSize: 14 },
      primaryButton: { backgroundColor: "#008746", borderColor: GREEN, borderWidth: 1, borderRadius: 6, padding: 13, alignItems: "center", marginTop: 14 },
      buttonText: { color: "#fff", fontWeight: "900", fontSize: 12, letterSpacing: 0.5, textAlign: "center" },
  orText: { color: "#a8c9b4", textAlign: "center", fontSize: 11, marginVertical: 15, letterSpacing: 1 },
     socialRow: { flexDirection: "row", gap: 10 },
  socialButton: { flex: 1, padding: 12, backgroundColor: "#08120c", borderWidth: 1, borderColor: "#006437", borderRadius: 6, alignItems: "center" },
       socialText: { color: "#fff", fontSize: 12, fontWeight: "900" },
     demoNote: { color: "#718c7a", fontSize: 10, textAlign: "center", marginTop: 14 },
   header: { backgroundColor: "#0a170f", borderBottomWidth: 1, borderBottomColor: "#006437", paddingHorizontal: 16, paddingVertical: 13, flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
     headerTitle: { color: "#fff", fontWeight: "900", fontSize: 19, letterSpacing: 1 },
      headerSub: { color: GREEN, fontSize: 9, fontWeight: "900", letterSpacing: 0.8, marginTop: 3 },
   logout: { backgroundColor: "#08120c", borderWidth: 1, borderColor: "#006437", borderRadius: 5, paddingVertical: 9, paddingHorizontal: 12 },
         logoutText: { color: "#fff", fontWeight: "900", fontSize: 10 },
         profileCard: { alignItems: "center" },
          avatar: { width: 70, height: 70, borderRadius: 35, borderWidth: 2, borderColor: GREEN, backgroundColor: "#08120c", alignItems: "center", justifyContent: "center", marginBottom: 8 },
     playerName: { color: "#fff", fontSize: 22, fontWeight: "900" },
    rankBox: { borderTopWidth: 1, borderBottomWidth: 1, borderColor: "#006437", paddingVertical: 12, marginVertical: 12, width: "100%", alignItems: "center" },
      rank: { color: GREEN, fontSize: 21, fontWeight: "900", letterSpacing: 1 },
     muted: { color: "#a8c9b4", fontSize: 11 },
  xpHeader: { width: "100%", flexDirection: "row", justifyContent: "space-between", marginBottom: 6 },
   progressTrack: { height: 10, width: "100%", backgroundColor: "#08120c", borderColor: "#006437", borderWidth: 1, borderRadius: 5, overflow: "hidden" },
       progressFill: { height: "100%", backgroundColor: GREEN },
         totalXp: { color: "#a8c9b4", fontSize: 11, alignSelf: "flex-start", marginTop: 7 },
      statsRow: { width: "100%", flexDirection: "row", justifyContent: "space-around", borderTopWidth: 1, borderTopColor: "#006437", paddingTop: 14, marginTop: 15 },
  statNumber: { color: "#fff", textAlign: "center", fontSize: 22, fontWeight: "900" },
      statLabel: { color: "#a8c9b4", fontSize: 9, marginTop: 2, fontWeight: "700" },
    sectionTitle: { color: "#fff", fontSize: 15, fontWeight: "900", marginBottom: 2 },
  filterRow: { gap: 7, paddingVertical: 12 },
           filterButton: { paddingHorizontal: 11, paddingVertical: 8, backgroundColor: "#08120c", borderWidth: 1, borderColor: "#006437", borderRadius: 5 },
         filterActive: { backgroundColor: "#008746", borderColor: GREEN },
     filterText: { color: "#fff", fontSize: 10, fontWeight: "900" },
       mission: { backgroundColor: "#08120c", borderWidth: 1, borderColor: "#006437", borderRadius: 8, padding: 14, marginBottom: 11, gap: 8 },
         missionDone: { opacity: 0.68, borderColor: "#234c32" },
   missionTop: { flexDirection: "row", justifyContent: "space-between" },
     missionCamp: { color: "#a8c9b4", fontWeight: "800", fontSize: 10 },
        missionXp: { color: GREEN, fontWeight: "900", fontSize: 11 },
         missionTitle: { color: "#fff", fontSize: 14, lineHeight: 20 },
           missionButton: { backgroundColor: "#008746", borderColor: GREEN, borderWidth: 1, borderRadius: 5, padding: 10, marginTop: 3 },
     missionButtonDone: { backgroundColor: "#0a170f", borderColor: "#234c32" },
    footer: { color: "#a8c9b4", textAlign: "center", fontSize: 9, letterSpacing: 0.8, paddingVertical: 16 },
  modalBackdrop: { flex: 1, backgroundColor: "rgba(0,0,0,0.86)", alignItems: "center", justifyContent: "center", padding: 20 },
     modalCard: { width: "100%", maxWidth: 390, alignItems: "center", padding: 25 },
       modalTitle: { color: "#fff", fontWeight: "900", fontSize: 17, textAlign: "center", marginTop: 15, marginBottom: 8 },
  gainedXp: { color: GREEN, fontSize: 22, fontWeight: "900", marginVertical: 7 },
});
