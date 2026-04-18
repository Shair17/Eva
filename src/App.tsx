import { StatusBar, useColorScheme } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { NavigationContainer } from '@react-navigation/native';
import { RootNavigation } from './navigation/RootNavigation';
import { PermissionProvider } from './contexts/PermissionProvider';

function App() {
  const isDarkMode = useColorScheme() === 'dark';

  return (
    <NavigationContainer>
      <PermissionProvider>
        <SafeAreaProvider>
          <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} />

          <RootNavigation />
        </SafeAreaProvider>
      </PermissionProvider>
    </NavigationContainer>
  );
}
export default App;
