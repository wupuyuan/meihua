export default defineAppConfig({
  pages: [
    'pages/divination/index',
    'pages/xiang/index',
    'pages/tiangan/index',
    'pages/dizhi/index',
    'pages/liugong/index',
    'pages/mine/index'
  ],
  window: {
    backgroundTextStyle: 'light',
    navigationBarBackgroundColor: '#0f0f10',
    navigationBarTitleText: '梅花易数',
    navigationBarTextStyle: 'white',
    backgroundColor: '#0f0f10'
  },
  tabBar: {
    color: '#8f7527',
    selectedColor: '#d4af37',
    backgroundColor: '#171718',
    borderStyle: 'black',
    list: [
      {
        pagePath: 'pages/divination/index',
        text: '计算'
      },
      {
        pagePath: 'pages/xiang/index',
        text: '类象'
      },
      {
        pagePath: 'pages/tiangan/index',
        text: '天干'
      },
      {
        pagePath: 'pages/dizhi/index',
        text: '地支'
      },
      {
        pagePath: 'pages/liugong/index',
        text: '64宫'
      }
    ]
  }
});
