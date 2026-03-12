import {
  View,
  StyleSheet,
  Image,
  StatusBar,
  useColorScheme,
  Button,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import React, { useRef, useState } from 'react';
import SignatureScreen from 'react-native-signature-canvas';

const SelfSignature = () => {
  const isDarkMode = useColorScheme() === 'dark';
  const [signature, setSignature] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const ref: any = useRef(false);

  const backgroundStyle = {
    backgroundColor: isDarkMode ? '#000000' : '#cccccc',
  };

  const handleSignature = (signature: string) => {
    console.log('Signature captured:', signature);
    setSignature(signature);
    setIsLoading(false);
  };

  const handleConfirm = () => {
    ref.current.readSignature();
  };

  const handleRemove = () => {
    ref.current.clearSignature();
    setSignature('');
  };

  return (
    <View style={styles.container}>
      <StatusBar
        barStyle={isDarkMode ? 'light-content' : 'dark-content'}
        backgroundColor={backgroundStyle.backgroundColor}
      />

      <SignatureScreen
        ref={ref}
        onOK={handleSignature}
        onEmpty={() => console.log('Signature empty')}
        autoClear={false}
        imageType="image/png"
      />

      <View style={styles.buttonContainer}>
        <Button title="Remove" onPress={handleRemove} />
        <Button title="Confirm" onPress={handleConfirm} />
      </View>

      <View style={styles.preview}>
        {signature !== '' && (
          <Image style={styles.previewImage} source={{ uri: signature }} />
        )}
      </View>
    </View>
  );
};
export default SelfSignature;

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#FFF',
    flex: 1,
  },
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginVertical: 10,
  },
  sectionTitle: {
    fontSize: 24,
    fontWeight: '600',
  },
  sectionDescription: {
    marginTop: 8,
    fontSize: 18,
    fontWeight: '400',
  },
  highlight: {
    fontWeight: '700',
  },
  preview: {
    height: 150,
    backgroundColor: '#F8F8F8',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 15,
  },
  previewImage: {
    width: 335,
    height: 50,
    resizeMode: 'contain',
  },
});
