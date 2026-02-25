import { StyleSheet, View, Text } from 'react-native';
import ExpansesList from './ExpansesList';
import ExpansesSummary from './ExpansesSummary';
import GlobalStyles from '../../constant/colors';

const ExpansesOutput = ({ expanses, expensesPeriod, fallbackText }: any) => {
  let content = <Text style={styles.infoText}>{fallbackText}</Text>;

  if (expanses.length > 0) {
    content = <ExpansesList expanses={expanses} />;
  }
  return (
    <View style={styles.container}>
      <ExpansesSummary expanses={expanses} periodName={expensesPeriod} />
      {content}
    </View>
  );
};
export default ExpansesOutput;
const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 24,
    paddingTop: 24,
    backgroundColor: GlobalStyles.GRAYBLUE,
  },
  infoText: {
    color: GlobalStyles.P_WHITE,
    paddingTop: 15,
    fontSize: 15,
    paddingBottom: 5,
    textAlign: 'center',
  },
});
