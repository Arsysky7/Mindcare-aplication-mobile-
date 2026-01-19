import React from 'react';
import { View, StyleSheet } from 'react-native';
import SOSButton from './SOSButton';

/**
 * Screen wrapper with SOS button
 * Usage: <ScreenWithSOS navigation={navigation}>{children}</ScreenWithSOS>
 */
const ScreenWithSOS = ({ children, navigation }) => {
    return (
        <View style={styles.container}>
            {children}
            <SOSButton navigation={navigation} />
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
});

export default ScreenWithSOS;
