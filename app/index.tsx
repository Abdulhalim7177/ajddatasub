import { StyleSheet, View, ActivityIndicator, Animated, BackHandler } from 'react-native';
import { WebView } from 'react-native-webview';
import { useEffect, useState, useRef } from 'react';

export default function HomeScreen() {
  const [fadeAnim] = useState(new Animated.Value(0));
  const [spinValue] = useState(new Animated.Value(0));
  const webViewRef = useRef<WebView>(null);

  const spin = spinValue.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '360deg']
  });

  useEffect(() => {
    // Start the fade in animation when component mounts
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 1000,
      useNativeDriver: true,
    }).start();

    // Start the spinning animation
    const spinAnimation = Animated.loop(
      Animated.timing(spinValue, {
        toValue: 1,
        duration: 2000,
        useNativeDriver: true,
      })
    );
    spinAnimation.start();

    // Handle Android back button to navigate back in WebView
    const backHandler = BackHandler.addEventListener('hardwareBackPress', () => {
      if (webViewRef.current) {
        webViewRef.current.goBack();
        return true; // Prevent default behavior
      }
      return false;
    });

    return () => {
      spinAnimation.stop();
      backHandler.remove();
    };
  }, []);

  const LoadingIndicator = () => {
    return (
      <View style={styles.loadingContainer}>
        <Animated.View style={{ transform: [{ rotate: spin }] }}>
          <ActivityIndicator size="large" color="#0000ff" />
        </Animated.View>
      </View>
    );
  };

  return (
    <Animated.View style={[styles.container, { opacity: fadeAnim }]}>
      <WebView
        ref={webViewRef}
        source={{ uri: 'https://ajddatasub.net.ng/mobile/login/' }}
        style={styles.webview}
        javaScriptEnabled={true}
        domStorageEnabled={true}
        mediaPlaybackRequiresUserAction={false}
        allowsInlineMediaPlayback={true}
        startInLoadingState={true}
        scalesPageToFit={true}
        renderLoading={() => <LoadingIndicator />}
        onLoadStart={() => console.log('Loading started')}
        onLoadEnd={() => console.log('Loading finished')}
      />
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
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#fff',
  },
});