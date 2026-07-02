import React from 'react';
import { View, Text } from '@tarojs/components';
import styles from './index.module.scss';
import { DI_ZHI } from '@/data/dizhi';

const DiZhiPage: React.FC = () => {
  return (
    <View className={styles.page}>
      <View className={styles.card}>
        <Text className={styles.title}>十二地支</Text>
        <View className={styles.table}>
          <View className={styles.header}>
            <Text className={styles.cell}>地支</Text>
            <Text className={styles.cell}>序号</Text>
            <Text className={styles.cell}>读音</Text>
            <Text className={styles.cell}>阴阳</Text>
            <Text className={styles.cell}>五行</Text>
            <Text className={styles.cell}>生肖</Text>
            <Text className={styles.cell}>方位</Text>
            <Text className={styles.cell}>时辰</Text>
          </View>
          {DI_ZHI.map((item, idx) => (
            <View key={idx} className={styles.row}>
              <Text className={styles.cell}>{item.name}</Text>
              <Text className={styles.cell}>{item.order}</Text>
              <Text className={styles.cell}>{item.pinyin}</Text>
              <Text className={styles.cell}>{item.yinYang}</Text>
              <Text className={styles.cell}>{item.wuXing}</Text>
              <Text className={styles.cell}>{item.zodiac}</Text>
              <Text className={styles.cell}>{item.direction}</Text>
              <Text className={styles.cell}>{item.hour}</Text>
            </View>
          ))}
        </View>
      </View>
    </View>
  );
};

export default DiZhiPage;
