import { Colors } from '../../constants';
import { StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

type props = {
  children: React.ReactNode;
};

const ScreenContainer = ({ children }: props) => {
  return <SafeAreaView style={styles.container}>{children}</SafeAreaView>;
};

export default ScreenContainer;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.backgroundDeep,
  },
});
