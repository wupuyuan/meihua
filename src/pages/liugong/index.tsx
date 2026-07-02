import React from 'react';
import { View, Text } from '@tarojs/components';
import styles from './index.module.scss';
import { LIU_GONG } from '@/data/liugong';

const LiuGongPage: React.FC = () => {
  return (
    <View className={styles.page}>
      <View className={styles.card}>
        <Text className={styles.title}>六十四宫</Text>
        <View className={styles.table}>
          <View className={styles.header}>
            <Text className={styles.cell}>宫位</Text>
            <Text className={styles.cell}>卦名</Text>
            <Text className={styles.cell}>卦象</Text>
            <Text className={styles.cell}>编码</Text>
            <Text className={styles.cell}>上卦</Text>
            <Text className={styles.cell}>下卦</Text>
            <Text className={styles.cell}>卦阶</Text>
          </View>
          {LIU_GONG.map((item, idx) => (
            <View key={idx} className={styles.row}>
              <Text className={styles.cell}>{item.palace}</Text>
              <Text className={styles.cell}>{item.name}</Text>
              <Text className={styles.cell}>{item.symbol}</Text>
              <Text className={styles.cell}>{item.code}</Text>
              <Text className={styles.cell}>{item.upper}</Text>
              <Text className={styles.cell}>{item.lower}</Text>
              <Text className={styles.cell}>{item.level}</Text>
            </View>
          ))}
        </View>
      </View>
    </View>
  );
};

export default LiuGongPage;
