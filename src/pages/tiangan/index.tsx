import React from 'react';
import { View, Text } from '@tarojs/components';
import styles from './index.module.scss';
import { TIAN_GAN } from '@/data/tiangan';

const TianGanPage: React.FC = () => {
  return (
    <View className={styles.page}>
      <View className={styles.card}>
        <Text className={styles.title}>十天干</Text>
        <View className={styles.table}>
          <View className={styles.header}>
            <Text className={styles.cell}>天干</Text>
            <Text className={styles.cell}>序号</Text>
            <Text className={styles.cell}>读音</Text>
            <Text className={styles.cell}>阴阳</Text>
            <Text className={styles.cell}>五行</Text>
            <Text className={styles.cell}>方位</Text>
          </View>
          {TIAN_GAN.map((item, idx) => (
            <View key={idx} className={styles.row}>
              <Text className={styles.cell}>{item.name}</Text>
              <Text className={styles.cell}>{item.order}</Text>
              <Text className={styles.cell}>{item.pinyin}</Text>
              <Text className={styles.cell}>{item.yinYang}</Text>
              <Text className={styles.cell}>{item.wuXing}</Text>
              <Text className={styles.cell}>{item.direction}</Text>
            </View>
          ))}
        </View>
      </View>
    </View>
  );
};

export default TianGanPage;
