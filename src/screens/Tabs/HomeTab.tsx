import React from 'react';
import { StyleSheet, Text, View, TextInput } from 'react-native';
import { AppStackParams } from '../../navigation/AppNavigation';
import { NativeBottomTabScreenProps } from '@react-navigation/bottom-tabs/unstable';
import { useNumberStore } from '../../stores/NumberStore';

type Props = NativeBottomTabScreenProps<AppStackParams, 'HomeTab'>;

export function HomeTab(props: Props) {
  const number = useNumberStore(s => s.number);
  const setNumber = useNumberStore(s => s.setNumber);

  return (
    <View>
      <Text>
        Aquí codifica la interfaz para tu pantalla de {props.route.name}
      </Text>

      <Text style={styles.text}>{number}</Text>

      <TextInput
        style={{
          width: '50%',
          height: 40,
          borderColor: 'gray',
          borderWidth: 1,
          marginTop: 50,
          alignSelf: 'center',
        }}
        keyboardType="number-pad"
        defaultValue={number.toString()}
        onChangeText={text => setNumber(parseInt(text))}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  text: {
    textAlign: 'center',
    marginTop: 50,
    fontSize: 50,
    fontWeight: 'bold',
  },
});
