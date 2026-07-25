/**
 * @format
 */

import DayPlannerScreen from '@modules/dayPlanner/DayPlannerScreen';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SafeAreaProvider } from 'react-native-safe-area-context';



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
