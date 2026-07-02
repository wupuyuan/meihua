import React, { useState, useCallback, useEffect } from 'react';
import { View, Text, Button } from '@tarojs/components';
import Taro from '@tarojs/taro';
import styles from './index.module.scss';
import DateTimePicker from '@/components/DateTimePicker';
import { meihuaFromDate, parseDateText, type MeihuaResult } from '@/utils/meihua';

const pad = (n: number) => String(n).padStart(2, '0');

const toDateValue = (dt: Date) => `${dt.getFullYear()}-${pad(dt.getMonth() + 1)}-${pad(dt.getDate())}`;
const toTimeValue = (dt: Date) => `${pad(dt.getHours())}:${pad(dt.getMinutes())}`;

const DivinationPage: React.FC = () => {
  const [dateValue, setDateValue] = useState(() => toDateValue(new Date()));
  const [timeValue, setTimeValue] = useState(() => toTimeValue(new Date()));
  const [result, setResult] = useState<MeihuaResult | null>(null);

  useEffect(() => {
    const dtText = `${dateValue} ${timeValue}`;
    const dt = parseDateText(dtText);
    if (!dt) {
      return;
    }
    const res = meihuaFromDate(dt);
    setResult(res);
  }, [dateValue, timeValue]);

  const handleUseNow = useCallback(() => {
    const cur = new Date();
    setDateValue(toDateValue(cur));
    setTimeValue(toTimeValue(cur));
  }, []);

  return (
    <View className={styles.page}>
      <View className={styles.card}>
        <DateTimePicker
          dateValue={dateValue}
          timeValue={timeValue}
          onDateChange={setDateValue}
          onTimeChange={setTimeValue}
          onNowClick={handleUseNow}
        />
      </View>

      {result && (
        <>
          <View className={`${styles.card} ${styles.lunarCard}`}>
            <View className={styles.lunarRow}>
              <Text className={styles.lunarTag}>农历</Text>
              <View className={styles.lunarRight}>
                <Text className={styles.lunarDateText}>{result.zodiac} {result.lunarDate}</Text>
                <Text className={styles.lunarGanZhi}>{result.ganZhi}</Text>
              </View>
            </View>
          </View>

          <View className={styles.card}>
            <View className={styles.moduleRow}>
              <Text className={styles.moduleTitle}>本卦</Text>
              <Text className={styles.hexResult}>{result.calcGroups[0][0].result}</Text>
            </View>
            <View className={styles.subList}>
              {result.calcGroups[0].slice(1).map((row, idx) => (
                <View key={idx} className={styles.subItem}>
                  <Text className={styles.subTitle}>{row.item}</Text>
                  <Text className={styles.subResult}>{row.result}</Text>
                  {row.logic && <Text className={styles.subLogic}>{row.logic}</Text>}
                </View>
              ))}
            </View>
          </View>

          <View className={styles.card}>
            <View className={styles.moduleRow}>
              <Text className={styles.moduleTitle}>互卦</Text>
              <Text className={styles.hexResult}>{result.calcGroups[1][0].result}</Text>
            </View>
            <View className={styles.subList}>
              {result.calcGroups[1].slice(1).map((row, idx) => (
                <View key={idx} className={styles.subItem}>
                  <Text className={styles.subTitle}>{row.item}</Text>
                  <Text className={styles.subResult}>{row.result}</Text>
                </View>
              ))}
            </View>
          </View>

          <View className={styles.card}>
            <View className={styles.moduleRow}>
              <Text className={styles.moduleTitle}>变卦</Text>
              <Text className={styles.hexResult}>{result.calcGroups[2][0].extra}</Text>
            </View>
            <View className={styles.subList}>
              <View className={styles.subItem}>
                <Text className={styles.subTitle}>{result.calcGroups[2][0].item}</Text>
                <Text className={styles.subResult}>{result.calcGroups[2][0].result}</Text>
                {result.calcGroups[2][0].logic && <Text className={styles.subLogic}>{result.calcGroups[2][0].logic}</Text>}
              </View>
              {result.calcGroups[2].slice(1).map((row, idx) => (
                <View key={idx} className={styles.subItem}>
                  <Text className={styles.subTitle}>{row.item}</Text>
                  <Text className={styles.subResult}>{row.result}</Text>
                </View>
              ))}
            </View>
          </View>
        </>
      )}
    </View>
  );
};

export default DivinationPage;
