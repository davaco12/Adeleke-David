import { useState } from 'react';
import { Dimensions, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

const { width } = Dimensions.get('window');
const isWeb = width > 500;
const calcWidth = isWeb ? 360 : width;
const btnSize = (calcWidth - 16 * 2 - 12 * 3) / 4;

const buttons = [
  ['C', '+/-', '%', '÷'],
  ['7', '8', '9', '×'],
  ['4', '5', '6', '−'],
  ['1', '2', '3', '+'],
  ['0', '.', '='],
];

export default function Calculator() {
  const [display, setDisplay] = useState('0');
  const [firstValue, setFirstValue] = useState('');
  const [operator, setOperator] = useState('');
  const [waitingForSecond, setWaitingForSecond] = useState(false);

  const handleNumber = (num: string) => {
    if (waitingForSecond) {
      setDisplay(num);
      setWaitingForSecond(false);
    } else {
      setDisplay(display === '0' ? num : display + num);
    }
  };

  const handleDecimal = () => {
    if (waitingForSecond) {
      setDisplay('0.');
      setWaitingForSecond(false);
      return;
    }
    if (!display.includes('.')) setDisplay(display + '.');
  };

  const handleOperator = (op: string) => {
    setFirstValue(display);
    setOperator(op);
    setWaitingForSecond(true);
  };

  const handleEquals = () => {
    if (!operator || !firstValue) return;
    const a = parseFloat(firstValue);
    const b = parseFloat(display);
    let result = 0;
    if (operator === '+') result = a + b;
    if (operator === '−') result = a - b;
    if (operator === '×') result = a * b;
    if (operator === '÷') result = b !== 0 ? a / b : 0;
    setDisplay(String(parseFloat(result.toFixed(10))));
    setOperator('');
    setFirstValue('');
    setWaitingForSecond(false);
  };

  const handleClear = () => {
    setDisplay('0');
    setFirstValue('');
    setOperator('');
    setWaitingForSecond(false);
  };

  const handlePress = (btn: string) => {
    if (btn === 'C') handleClear();
    else if (btn === '+/-') setDisplay(String(parseFloat(display) * -1));
    else if (btn === '%') setDisplay(String(parseFloat(display) / 100));
    else if (btn === '=') handleEquals();
    else if (btn === '.') handleDecimal();
    else if (['+', '−', '×', '÷'].includes(btn)) handleOperator(btn);
    else handleNumber(btn);
  };

  const getButtonColor = (btn: string) => {
    if (['+', '−', '×', '÷', '='].includes(btn)) return '#FF6B6B';
    if (['C', '+/-', '%'].includes(btn)) return '#845EC2';
    return '#1A1A2E';
  };

  return (
    <View style={styles.screen}>
      <View style={[styles.container, { width: calcWidth }]}>
        {/* Display */}
        <View style={styles.displayContainer}>
          <Text style={styles.operatorText}>{operator}</Text>
          <Text
            style={[styles.displayText, display.length > 9 && styles.displayTextSmall]}
            numberOfLines={1}
            adjustsFontSizeToFit
          >
            {display}
          </Text>
        </View>

        {/* Buttons */}
        <View style={styles.buttonsContainer}>
          {buttons.map((row, rowIndex) => (
            <View key={rowIndex} style={styles.row}>
              {row.map((btn) => (
                <TouchableOpacity
                  key={btn}
                  style={[
                    styles.button,
                    {
                      backgroundColor: getButtonColor(btn),
                      width: btn === '0' ? btnSize * 2 + 12 : btnSize,
                      height: btnSize,
                      borderRadius: btnSize / 2,
                      paddingLeft: btn === '0' ? 28 : 0,
                      alignItems: btn === '0' ? 'flex-start' : 'center',
                    },
                  ]}
                  onPress={() => handlePress(btn)}
                  activeOpacity={0.7}
                >
                  <Text style={styles.buttonText}>{btn}</Text>
                </TouchableOpacity>
              ))}
            </View>
          ))}
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#0D0D0D',
    alignItems: 'center',
    justifyContent: 'flex-end',
  },
  container: {
    justifyContent: 'flex-end',
    paddingBottom: 25,
    paddingHorizontal: 16,
  },
  displayContainer: {
    paddingHorizontal: 10,
    paddingBottom: 20,
    alignItems: 'flex-end',
  },
  operatorText: {
    color: '#FF6B6B',
    fontSize: 24,
    marginBottom: 4,
  },
  displayText: {
    color: '#ffffff',
    fontSize: 72,
    fontWeight: '300',
  },
  displayTextSmall: {
    fontSize: 48,
  },
  buttonsContainer: {
    gap: 12,
  },
  row: {
    flexDirection: 'row',
    gap: 12,
  },
  button: {
    justifyContent: 'center',
  },
  buttonText: {
    color: '#ffffff',
    fontSize: 28,
    fontWeight: '500',
  },
});