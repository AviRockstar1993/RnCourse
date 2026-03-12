import { StyleSheet, Text, View } from 'react-native';
import { useContext, useLayoutEffect } from 'react';
import { useNavigation } from '@react-navigation/native';
import IconButtons from '../components/UI/IconButtons';
import GlobalStyles from '../constant/colors';
import Buttons from '../components/UI/Buttons';
import { ExpanseContext } from '../store/expanse-context';

const ManageExpanses = ({ route }: any) => {
  const expansesId = route?.params?.expanseId;
  const isEditable = !!expansesId;
  const navigation = useNavigation<any>();

  const expansesCtx = useContext(ExpanseContext);

  useLayoutEffect(() => {
    navigation.setOptions({
      title: isEditable ? 'Edit Expanse' : 'Add Expanse',
    });
  }, [navigation, isEditable]);

  const cancelHandler = () => {
    navigation.goBack();
  };
  const confirmHandler = () => {
    if (isEditable) {
      expansesCtx.updateExpanse(expansesId, {
        description: 'Time travel is pissible',
        amount: 87654.98,
        date: new Date('2025-08-13'),
      });
    } else {
      expansesCtx.addExpanse({
        description: 'Emi Bill',
        amount: 1200,
        date: new Date('2026-06-15'),
      });
    }
    navigation.goBack();
  };

  //for delete expanses
  const deleteExpanseHandler = () => {
    expansesCtx.deleteExpanse(expansesId);
    navigation.goBack();
  };

  return (
    <View style={styles.conatiner}>
      <View style={styles.buttons}>
        <Buttons style={styles.button} mode="flat" onPress={cancelHandler}>
          Cancel
        </Buttons>
        <Buttons style={styles.button} onPress={confirmHandler}>
          {isEditable ? 'Update' : 'Add'}
        </Buttons>
      </View>
      {isEditable && (
        <View style={styles.deleteContainer}>
          <IconButtons
            icon="trash-outline"
            size={30}
            color={GlobalStyles.CHAT_BLACK}
            onPress={deleteExpanseHandler}
          />
        </View>
      )}
    </View>
  );
};
export default ManageExpanses;
const styles = StyleSheet.create({
  conatiner: {
    flex: 1,
    padding: 24,
    backgroundColor: GlobalStyles.GRAYBLUE,
  },
  deleteContainer: {
    marginTop: 16,
    paddingTop: 8,
    borderTopWidth: 2,
    borderTopColor: GlobalStyles.BLUEGREEN,
    alignItems: 'center',
  },
  buttons: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  button: {
    minWidth: 100,
    marginHorizontal: 8,
    alignItems: 'center',
  },
});
