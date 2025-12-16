import { StyleSheet, View, ActivityIndicator, Animated } from 'react-native';
import { WebView } from 'react-native-webview';
import { Link } from 'expo-router';
import { useEffect, useState } from 'react';

export default function ModalScreen() {
  const [fadeAnim] = useState(new Animated.Value(0));
  const [bounceValue] = useState(new Animated.Value(0));

  useEffect(() => {
    // Fade in animation
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 1000,
      useNativeDriver: true,
    }).start();

    // Bounce animation for close button
    Animated.loop(
      Animated.sequence([
        Animated.timing(bounceValue, {
          toValue: -5,
          duration: 800,
          useNativeDriver: true,
        }),
        Animated.timing(bounceValue, {
          toValue: 0,
          duration: 800,
          useNativeDriver: true,
        }),
      ])
    ).start();
  }, []);

  const LoadingIndicator = () => (
    <View style={styles.loadingContainer}>
      <ActivityIndicator size="large" color="#0000ff" />
    </View>
  );

  return (
    <Animated.View style={[styles.container, { opacity: fadeAnim }]}>
      <WebView
        source={{ uri: 'https://ajddatasub.net.ng/' }}
        style={styles.webview}
        javaScriptEnabled={true}
        domStorageEnabled={true}
        mediaPlaybackRequiresUserAction={false}
        allowsInlineMediaPlayback={true}
        startInLoadingState={true}
        scalesPageToFit={true}
        renderLoading={() => <LoadingIndicator />}
      />
      <Link href="/" dismissTo style={styles.link}>
        <Animated.Text style={[styles.linkText, { transform: [{ translateY: bounceValue }] }]}>
          Close
        </Animated.Text>
      </Link>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 20, // Reduced padding at the top
    backgroundColor: '#fff',
  },
  webview: {
    flex: 1,
    width: '100%',
  },
  link: {
    position: 'absolute',
    top: 10,
    right: 10,
    zIndex: 1,
    backgroundColor: '#fff',
    padding: 10,
    borderRadius: 5,
  },
  linkText: {
    fontSize: 16,
    color: '#007AFF',
    fontWeight: 'bold',
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#fff',
  },
});
