import { Pressable } from 'react-native';
import { Text } from 'react-native-gesture-handler';
import { horizontalScaling, verticalScaling } from '../../globalStyle/scaling';
import { Colors } from '../../globalStyle/design';

const Button = ({ name, onPress }) => {
  return (
    <Pressable
      onPress={onPress}
      style={{
        height: verticalScaling(48),
        width: horizontalScaling(295),
        backgroundColor: Colors.Button,
        paddingHorizontal: horizontalScaling(24),
        paddingVertical: verticalScaling(10),
        borderRadius: horizontalScaling(5),
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <Text style={{ color: '#ffff' }}>{name}</Text>
    </Pressable>
  );
};

export default Button;
