import ScreenContainer from '../components/common/ScreenContainer';
import { Colors, Fonts } from '../constants';
import { StyleSheet, Text, View } from 'react-native';

const Home = () => {
  return (
    <ScreenContainer>
      <View>
        <Text style={styles.text}>Hello</Text>
      </View>
    </ScreenContainer>
  );
};

export default Home;

const styles = StyleSheet.create({
  text: {
    color: Colors.textPrimary,
    fontFamily: Fonts.bold,
    fontSize: 28,
  },
});
