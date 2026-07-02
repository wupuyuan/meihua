import React, { useState } from 'react';
import { View, Text } from '@tarojs/components';
import classnames from 'classnames';
import styles from './index.module.scss';
import { BA_GUA_XIANG } from '@/data/baguaXiang';

const XiangPage: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggle = (idx: number) => {
    setOpenIndex(openIndex === idx ? null : idx);
  };

  return (
    <View className={styles.page}>
      <View className={styles.card}>
        <Text className={styles.title}>八卦万物类象全表</Text>
        {BA_GUA_XIANG.map((gua, idx) => (
          <View key={idx} className={styles.guaItem}>
            <View className={styles.guaHeader} onClick={() => toggle(idx)}>
              <Text className={styles.guaName}>{gua.name}</Text>
              <Text className={classnames(styles.arrow, openIndex === idx && styles.arrowOpen)}>▸</Text>
            </View>
            {openIndex === idx && (
              <View className={styles.guaBody}>
                {gua.lines.map((line, lIdx) => (
                  <View key={lIdx} className={styles.lineItem}>
                    <Text className={styles.lineKey}>{line[0]}：</Text>
                    <Text>{line[1]}</Text>
                  </View>
                ))}
              </View>
            )}
          </View>
        ))}
      </View>
    </View>
  );
};

export default XiangPage;
