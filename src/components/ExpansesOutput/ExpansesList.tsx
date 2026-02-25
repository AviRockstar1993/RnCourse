import { FlatList, StyleSheet, Text, View } from 'react-native';
import GlobalStyles from '../../constant/colors';
import ExpanseItem from './ExpanseItem';

const ExpansesList = ({ expanses }: any) => {
  const renderItem = ({ item }: any) => {
    return (
      <ExpanseItem
        description={item.description}
        amount={item.amount}
        date={item.date}
        id={item.id}
      />
    );
  };
  return (
    <View style={{ marginTop: 10 }}>
      <FlatList
        data={expanses}
        renderItem={renderItem}
        keyExtractor={item => item.id}
        contentContainerStyle={{ paddingBottom: 90 }}
      />
    </View>
  );
};
export default ExpansesList;

const styles = StyleSheet.create({
  item: {
    color: GlobalStyles.S_WHITE,
    paddingTop: 10,
    fontSize: 14,
  },
  container: {
    backgroundColor: GlobalStyles.COBALTBLUE,
  },
});
