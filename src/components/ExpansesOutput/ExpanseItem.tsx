import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import GlobalStyles from '../../constant/colors';
import { getFormattedDate } from '../../utills/dateFormatter';
import { useNavigation } from '@react-navigation/native';
import strings from '../../constant/strings';

const ExpanseItem = ({ description, amount, date, id }: any) => {
  const navigation = useNavigation<any>();
  const expansePressHandler: any = () => {
    navigation.navigate(strings.ManageExpanses, {
      expanseId: id,
    });
  };

  return (
    <Pressable
      onPress={expansePressHandler}
      style={({ pressed }) => pressed && styles.pressed}
    >
      <View style={styles.expanseItem}>
        <View>
          <Text style={[styles.textBase, styles.description]}>
            {description}
          </Text>
          <Text style={styles.textBase}>
            {date ? getFormattedDate(date) : ''}
          </Text>
        </View>

        <View style={styles.amountContainer}>
          <Text style={styles.amount}>₹{amount}</Text>
        </View>
      </View>
    </Pressable>
  );
};
export default ExpanseItem;

const styles = StyleSheet.create({
  expanseItem: {
    marginVertical: 8,
    padding: 10,
    backgroundColor: GlobalStyles.BLUEGREEN,
    flexDirection: 'row',
    justifyContent: 'space-between',
    elevation: 5,
    shadowRadius: 5,
    shadowColor: GlobalStyles.GREY_4,
    shadowOffset: { width: 2, height: 2 },
    shadowOpacity: 0.5,
  },
  textBase: {
    color: GlobalStyles.P_BLACK,
  },
  description: {
    fontSize: 16,
    marginBottom: 4,
    fontWeight: 'bold',
  },
  amountContainer: {
    paddingHorizontal: 12,
    paddingVertical: 4,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: GlobalStyles.P_WHITE,
    borderRadius: 5,
  },
  amount: {
    color: GlobalStyles.purple,
    fontWeight: 'bold',
  },
  pressed: {
    opacity: 0.75,
  },
});
