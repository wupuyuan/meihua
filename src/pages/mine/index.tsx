import React from 'react';
import { View, Text } from '@tarojs/components';
import styles from './index.module.scss';

const MinePage: React.FC = () => {
  return (
    <View className={styles.page}>
      <View className={styles.card}>
        <Text className={styles.title}>使用说明</Text>
        <Text className={styles.sectionTitle}>梅花易数时间起卦法</Text>
        <Text className={styles.text}>
          梅花易数相传为宋代邵雍所著，以时间起卦是其中一种常用的起卦方法。本小程序根据您输入的公历日期时间，自动转换为农历，并按梅花易数的规则进行起卦。
        </Text>
        <Text className={styles.sectionTitle}>起卦规则</Text>
        <Text className={styles.listItem}>1. 上卦 = (年支数 + 农历月 + 农历日) ÷ 8 取余数</Text>
        <Text className={styles.listItem}>2. 下卦 = (年支数 + 农历月 + 农历日 + 时辰数) ÷ 8 取余数</Text>
        <Text className={styles.listItem}>3. 动爻 = (年支数 + 农历月 + 农历日 + 时辰数) ÷ 6 取余数</Text>
        <Text className={styles.sectionTitle}>卦象说明</Text>
        <Text className={styles.text}>
          本卦代表事物的现状；互卦代表事物发展的过程；变卦代表事物的结果。动爻是卦中变化的爻位，通过动爻可以得出变卦。
        </Text>
        <Text className={styles.sectionTitle}>关于本程序</Text>
        <Text className={styles.text}>
          本程序仅供传统文化学习和参考，不作为任何决策依据。八卦万物类象内容来源于《梅花易数》原著及相关传统文献。
        </Text>
      </View>
    </View>
  );
};

export default MinePage;
