import React from 'react';
import { View, Text, Picker } from '@tarojs/components';
import styles from './index.module.scss';

interface DateTimePickerProps {
  dateValue: string;
  timeValue: string;
  onDateChange: (value: string) => void;
  onTimeChange: (value: string) => void;
  onNowClick?: () => void;
}

const DateTimePicker: React.FC<DateTimePickerProps> = ({
  dateValue,
  timeValue,
  onDateChange,
  onTimeChange,
  onNowClick
}) => {
  return (
    <View className={styles.container}>
      <View className={styles.pickerItem}>
        <Picker mode="date" value={dateValue} onChange={(e) => onDateChange(e.detail.value)}>
          <View className={styles.pickerValue}>{dateValue}</View>
        </Picker>
      </View>
      <View className={styles.pickerItem}>
        <Picker mode="time" value={timeValue} onChange={(e) => onTimeChange(e.detail.value)}>
          <View className={styles.pickerValue}>{timeValue}</View>
        </Picker>
      </View>
      {onNowClick && (
        <View className={styles.nowBtnItem} onClick={onNowClick}>
          <View className={styles.nowBtn}>
            <Text className={styles.nowIcon}>⏱</Text>
          </View>
        </View>
      )}
    </View>
  );
};

export default DateTimePicker;
