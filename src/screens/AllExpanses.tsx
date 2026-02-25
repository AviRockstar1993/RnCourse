import { StyleSheet, Text, View } from 'react-native';
import ExpansesOutput from '../components/ExpansesOutput/ExpansesOutput';
import { ExpanseContext } from '../store/expanse-context';
import { useContext } from 'react';

const AllExpanses = () => {
  const expanseCtx = useContext(ExpanseContext);
  return (
    <View style={styles.conatiner}>
      <ExpansesOutput
        expanses={expanseCtx.expanses}
        expensesPeriod="Total"
        fallbackText="No new Expanse found!!"
      />
    </View>
  );
};
export default AllExpanses;
const styles = StyleSheet.create({
  conatiner: {
    flex: 1,
  },
});
