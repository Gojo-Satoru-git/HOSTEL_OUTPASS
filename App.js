import React from 'react';
import { StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { NavigationContainer } from '@react-navigation/native';
import MainNavigation from './Navigation/MainNavigation';
import GlobalStyle from './globalStyle/Globalstyle';
import { Provider } from 'react-redux';
import store from './redux/store';

const App = () => {
  return (
    <Provider store={store}>
      <SafeAreaView style={styles.safeArea} edges={['top', 'right', 'left']}>
        <NavigationContainer theme={GlobalStyle.NavigationConatainerTheme}>
          <MainNavigation />
        </NavigationContainer>
      </SafeAreaView>
    </Provider>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#94DBEE',
  },
  gradient: {
    flex: 1,
  },
});

export default App;
