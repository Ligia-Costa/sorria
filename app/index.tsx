import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useEffect, useState } from 'react';
// Correção: Apenas CameraView é necessário para o componente.
import { CameraView, Camera } from 'expo-camera'; 
// Correção: O nome correto do tipo é FaceDetectionResult
import { DetectionResult } from 'expo-face-detector'; 

const FRASES = [
  "O seu sorriso pode mudar o dia de alguém.",
  "Continue sorrindo, a vida é linda.",
  "Você fica muito bem quando sorri!",
  "Um sorriso é a felicidade debaixo do seu nariz.",
  "Que o seu dia seja brilhante como o seu sorriso."
];

export default function SmileApp() {
  const [temPermissao, setTemPermissao] = useState<boolean | null>(null);
  const [frase, setFrase] = useState('Aponte para um rosto...');

  useEffect(() => {
    (async () => {
      // Correção: O pedido de permissão deve ser feito pelo Camera
      const { status } = await Camera.requestCameraPermissionsAsync();
      setTemPermissao(status === 'granted');
    })();
  }, []);

  // Correção: Usando o tipo correto FaceDetectionResult
  const handleFaceDetected = (result: DetectionResult) => {
    if (result.faces.length > 0) {
      const face = result.faces[0];
      if (face.smilingProbability && face.smilingProbability > 0.7) {
        const randomIndex = Math.floor(Math.random() * FRASES.length);
        setFrase(FRASES[randomIndex]);
      } else {
        setFrase("Agora, dê um belo sorriso!");
      }
    } else {
      setFrase("Aponte para um rosto...");
    }
  };

  if (temPermissao === null) return <View />;
  if (temPermissao === false) return <Text style={styles.textoPermissao}>É necessário permitir o uso da câmera.</Text>;

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="light" />
      
      {/* Correção: A estrutura correta com a câmera no fundo */}
      <CameraView
        style={StyleSheet.absoluteFillObject} // Ocupa todo o espaço disponível
        facing='front'
        onFaceDetected={handleFaceDetected}
        faceDetectorSettings={{
          mode: 'fast',
          detectLandmarks: 'none',
          runClassifications: 'all',
          minDetectionInterval: 500,
          tracking: true,
        }}
      />

      {/* Correção: O texto fica por cima, como um componente irmão */}
      <View style={styles.overlay}>
        <Text style={styles.fraseText}>{frase}</Text>
      </View>
    </SafeAreaView>
  );
}

// Estilos corretos, sem a necessidade do style 'camera'
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
  },
  overlay: {
    flex: 1,
    justifyContent: 'flex-end',
    alignItems: 'center',
    paddingBottom: 80,
  },
  fraseText: {
    fontSize: 26,
    fontWeight: 'bold',
    color: 'white',
    textAlign: 'center',
    marginHorizontal: 20,
    backgroundColor: 'rgba(0,0,0,0.7)',
    padding: 20,
    borderRadius: 15,
  },
  textoPermissao: {
    flex: 1,
    textAlign: 'center',
    textAlignVertical: 'center',
    fontSize: 18
  }
});