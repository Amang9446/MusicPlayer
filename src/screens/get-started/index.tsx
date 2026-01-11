import ScreenContainer from '../../components/common/ScreenContainer';
import { Colors, Fonts } from '../../constants';
import {
  horizontalScale,
  normalize,
  verticalScale,
} from '../../constants/responsive';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

const GetStarted = ({
  setIsGetStarted,
}: {
  setIsGetStarted: (value: boolean) => void;
}) => {
  const handleGetStarted = () => {
    setIsGetStarted(true);
  };

  return (
    <ScreenContainer>
      <View style={styles.container}>
        <Text style={styles.title}>Your Music, Your Way</Text>
        <Text style={styles.description}>
          Discover a world of music tailored just for you. Enjoy seamless
          playback, personalized playlists, and effortless discovery.
        </Text>
        <View style={styles.buttonContainer}>
          <TouchableOpacity
            activeOpacity={0.7}
            style={styles.getStartedButton}
            accessibilityRole="button"
            accessibilityLabel="get-started-button"
            onPress={handleGetStarted}
          >
            <Text style={styles.getStartedButtonText}>Get Started</Text>
          </TouchableOpacity>
        </View>
      </View>
    </ScreenContainer>
  );
};

export default GetStarted;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'flex-end',
    alignItems: 'center',
    paddingHorizontal: horizontalScale(16),
    paddingBottom: verticalScale(60),
  },
  title: {
    color: Colors.textPrimary,
    fontSize: normalize(32),
    fontFamily: Fonts.bold,
    textAlign: 'center',
  },
  description: {
    color: Colors.textPrimary,
    fontSize: normalize(16),
    fontFamily: Fonts.regular,
    textAlign: 'center',
    lineHeight: verticalScale(24),
    marginTop: verticalScale(10),
  },
  buttonContainer: {
    width: '100%',
    marginTop: verticalScale(24),
    paddingVertical: verticalScale(12),
  },
  getStartedButton: {
    paddingVertical: verticalScale(16),
    borderRadius: normalize(40),
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.primary,
  },
  getStartedButtonText: {
    color: Colors.white,
    fontSize: normalize(16),
    fontFamily: Fonts.bold,
    textAlign: 'center',
  },
});
