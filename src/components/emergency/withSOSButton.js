import React from 'react';
import { View, StyleSheet } from 'react-native';
import SOSButton from './SOSButton';

/**
 * Higher Order Component (HOC) to add SOS button to screens
 * Usage: export default withSOSButton(YourScreen);
 */
const withSOSButton = (WrappedComponent) => {
  const ComponentWithSOS = (props) => {
    return (
      <View style={styles.container}>
        <WrappedComponent {...props} />
        <SOSButton navigation={props.navigation} />
      </View>
    );
  };

  // Preserve the display name for debugging
  ComponentWithSOS.displayName = `withSOSButton(${WrappedComponent.displayName || WrappedComponent.name || 'Component'})`;

  return ComponentWithSOS;
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});

export default withSOSButton;
