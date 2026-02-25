import { Text, View, StyleSheet } from 'react-native';
import GlobalStyles from '../../constant/colors';

const ExpansesSummary = ({ expanses, periodName }: any) => {
  const expanseSum = (expanses ?? []).reduce(
    (sum: number, expanse: any) => sum + expanse.amount,
    0,
  );
  return (
    <View style={styles.container}>
      <Text style={styles.period}>{periodName}</Text>
      <Text style={styles.sum}>${expanseSum.toFixed(2)}</Text>
    </View>
  );
};
export default ExpansesSummary;

const styles = StyleSheet.create({
  container: {
    backgroundColor: GlobalStyles.lightPurple,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderRadius: 5,
    padding: 5,
  },
  period: {
    fontSize: 12,
    color: GlobalStyles.COBALTBLUE,
  },
  sum: {
    fontSize: 16,
    fontWeight: 'bold',
    color: GlobalStyles.purple,
  },
});
