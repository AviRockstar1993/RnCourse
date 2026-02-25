import { Pressable, StyleSheet, Text, View } from 'react-native';
import GlobalStyles from '../../constant/colors';

const Buttons = ({ children, onPress, mode, style }: any) => {
  return (
    <View style={style}>
      <Pressable
        onPress={onPress}
        style={({ pressed }) => pressed && styles.pressed}
      >
        <View style={[styles.button, mode === 'flat' && styles.flat]}>
          <Text style={[styles.buttonText, mode === 'flat' && styles.flatText]}>
            {children}
          </Text>
        </View>
      </Pressable>
    </View>
  );
};
export default Buttons;
const styles = StyleSheet.create({
  button: {
    borderRadius: 4,
    padding: 8,
    backgroundColor: GlobalStyles.COBALTBLUE,
  },
  flat: {
    backgroundColor: 'transparent',
  },
  buttonText: {
    alignItems: 'center',
    color: GlobalStyles.P_WHITE,
    justifyContent: 'center',
  },
  flatText: {
    color: GlobalStyles.S_WHITE,
  },
  pressed: {
    opacity: 0.75,
    backgroundColor: GlobalStyles.COBALTBLUE,
    borderRadius: 4,
  },
});
