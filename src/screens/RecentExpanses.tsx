import { StyleSheet, Text, View } from 'react-native';
import ExpansesOutput from '../components/ExpansesOutput/ExpansesOutput';
import { ExpanseContext } from '../store/expanse-context';
import { useContext } from 'react';
import { getMinusDate } from '../utills/dateFormatter';

const RecentExpanses = () => {
  const recentCtx = useContext(ExpanseContext);
  const recentExpanse = recentCtx.expanses.filter((expanse: any) => {
    const today = new Date();
    const getLastSevenDays = getMinusDate(today, 7);
    return expanse.date > getLastSevenDays && expanse.date <= today;
  });
  return (
    <View>
      <ExpansesOutput
        expanses={recentExpanse}
        expensesPeriod="Last 7 days"
        fallbackText="No expanse occured in last 7 days"
      />
    </View>
  );
};
export default RecentExpanses;
const styles = StyleSheet.create({
  conatiner: {
    flex: 1,
    justifyContent: 'center',
    alignContent: 'center',
  },
});
