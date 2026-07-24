/**
 * @format
 */

// Must be the first import so gesture-handler can install its native event
// listeners before any other module touches the RN bridge.
import 'react-native-gesture-handler';
import { AppRegistry } from 'react-native';
import App from './App';
import { name as appName } from './app.json';

AppRegistry.registerComponent(appName, () => App);
