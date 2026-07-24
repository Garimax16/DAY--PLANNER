import {trigger} from 'react-native-haptic-feedback';

const options = {
  enableVibrateFallback: true,
  ignoreAndroidSystemSettings: false,
};

const useHapticFeedback = () => {
  const triggerSnapHaptic = () => trigger('impactLight', options);

  return {triggerSnapHaptic};
};

export default useHapticFeedback;
