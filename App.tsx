/**
 * @format
 */

import React from 'react';
import {GestureHandlerRootView} from 'react-native-gesture-handler';
import {SafeAreaProvider} from 'react-native-safe-area-context';

import DayPlannerScreen from '@modules/dayPlanner/DayPlannerScreen';

function App() {
  return (
    <GestureHandlerRootView style={{flex: 1}}>
      <SafeAreaProvider>
        <DayPlannerScreen />
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}

export default App;
