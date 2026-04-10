/**
 * 南宁市智慧城市数据中心 - 主控制脚本
 * @author AI Architect
 * @version 1.1.0
 */

// ========================================
// 日志系统
// ========================================
const Logger = {
  prefix: '[南宁大屏]',
  info: function(msg, ...args) {
    console.log(`${this.prefix} [INFO] ${msg}`, ...args);
  },
  warn: function(msg, ...args) {
    console.warn(`${this.prefix} [WARN] ${msg}`, ...args);
  },
  error: function(msg, ...args) {
    console.error(`${this.prefix} [ERROR] ${msg}`, ...args);
  },
  debug: function(msg, ...args) {
    console.debug(`${this.prefix} [DEBUG] ${msg}`, ...args);
  }
};

// ========================================
// 年份状态管理 & 数据定义
// ========================================
let currentYear = 2023;

const YEAR_DATA = {
  2021: {
    gdp: [
      { name: '青秀区', value: 1350 },
      { name: '兴宁区', value: 520 },
      { name: '西乡塘区', value: 720 },
      { name: '江南区', value: 580 },
      { name: '良庆区', value: 420 },
      { name: '邕宁区', value: 280 },
      { name: '武鸣区', value: 260 }
    ],
    industry: [
      { value: 11.8, name: '第一产业' },
      { value: 32.6, name: '第二产业' },
      { value: 55.6, name: '第三产业' }
    ],
    investment: [140, 165, 210, 240, 270, 290, 320, 300, 310, 350, 370, 400],
    coreStats: {
      gdp: 4286.8,
      population: 752.6,
      urbanization: 89.2,
      area: 1850
    },
    gauge: 75.2,
    populationIndex: 0
  },
  2022: {
    gdp: [
      { name: '青秀区', value: 1580 },
      { name: '兴宁区', value: 600 },
      { name: '西乡塘区', value: 820 },
      { name: '江南区', value: 680 },
      { name: '良庆区', value: 530 },
      { name: '邕宁区', value: 350 },
      { name: '武鸣区', value: 320 }
    ],
    industry: [
      { value: 9.6, name: '第一产业' },
      { value: 30.2, name: '第二产业' },
      { value: 60.2, name: '第三产业' }
    ],
    investment: [160, 190, 250, 290, 320, 350, 380, 360, 380, 420, 450, 490],
    coreStats: {
      gdp: 5010.2,
      population: 812.5,
      urbanization: 93.8,
      area: 2035
    },
    gauge: 81.6,
    populationIndex: 2
  },
  2023: {
    gdp: [
      { name: '青秀区', value: 1820 },
      { name: '兴宁区', value: 680 },
      { name: '西乡塘区', value: 920 },
      { name: '江南区', value: 780 },
      { name: '良庆区', value: 650 },
      { name: '邕宁区', value: 420 },
      { name: '武鸣区', value: 380 }
    ],
    industry: [
      { value: 8.2, name: '第一产业' },
      { value: 28.5, name: '第二产业' },
      { value: 63.3, name: '第三产业' }
    ],
    investment: [200, 230, 290, 350, 380, 420, 460, 430, 450, 490, 530, 580],
    coreStats: {
      gdp: 5834.2,
      population: 887.7,
      urbanization: 98.5,
      area: 2218
    },
    gauge: 86.5,
    populationIndex: 4
  }
};

// ========================================
// 全局配置
// ========================================
const CONFIG = {
  colors: {
    primary: '#00d4ff',
    secondary: '#00fff0',
    accent: '#a855f7',
    success: '#22c55e',
    warning: '#f97316',
    danger: '#f43f5e',
    gold: '#fbbf24'
  },
  chartColors: ['#00d4ff', '#a855f7', '#22c55e', '#f97316', '#f43f5e', '#fbbf24', '#00fff0'],
  animationDuration: 1500
};

// ========================================
// 工具函数
// ========================================

/**
 * 校验DOM元素是否存在
 * @param {string} elementId - 元素ID
 * @returns {HTMLElement|null}
 */
function validateElement(elementId) {
  const element = document.getElementById(elementId);
  if (!element) {
    Logger.warn(`DOM元素不存在: #${elementId}`);
    return null;
  }
  return element;
}

/**
 * 显示加载状态
 * @param {string} elementId - 容器ID
 */
function showLoading(elementId) {
  const container = document.getElementById(elementId);
  if (container) {
    container.innerHTML = '<div class="chart-loading">加载中...</div>';
  }
}

/**
 * 隐藏加载状态
 * @param {string} elementId - 容器ID
 */
function hideLoading(elementId) {
  const container = document.getElementById(elementId);
  if (container) {
    const loading = container.querySelector('.chart-loading');
    if (loading) {
      loading.remove();
    }
  }
}

/**
 * 数字动画
 * @param {HTMLElement} element - 目标元素
 * @param {number} target - 目标数值
 * @param {number} duration - 动画时长
 */
function animateNumber(element, target, duration = 1500) {
  if (!element || typeof target !== 'number' || isNaN(target)) {
    Logger.warn('animateNumber: 参数无效', { element, target });
    return;
  }

  const start = 0;
  const startTime = performance.now();
  const isFloat = target.toString().includes('.');
  const decimals = isFloat ? (target.toString().split('.')[1] || '').length : 0;
  
  function update(currentTime) {
    try {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const easeProgress = 1 - Math.pow(1 - progress, 3);
      const current = start + (target - start) * easeProgress;
      
      element.textContent = isFloat ? current.toFixed(decimals) : Math.floor(current);
      
      if (progress < 1) {
        requestAnimationFrame(update);
      }
    } catch (err) {
      Logger.error('数字动画执行失败', err);
    }
  }
  
  requestAnimationFrame(update);
}

/**
 * 初始化数字动画
 */
function initNumberAnimations() {
  try {
    const elements = document.querySelectorAll('.stat-value[data-target]');
    Logger.info(`初始化数字动画, 共${elements.length}个元素`);
    
    elements.forEach(el => {
      const target = parseFloat(el.dataset.target);
      if (!isNaN(target)) {
        animateNumber(el, target);
      } else {
        Logger.warn('无效的data-target值', el.dataset.target);
      }
    });
  } catch (err) {
    Logger.error('初始化数字动画失败', err);
  }
}

// ========================================
// 时间更新
// ========================================
function updateTime() {
  try {
    const now = new Date();
    
    const dateOptions = { year: 'numeric', month: '2-digit', day: '2-digit', weekday: 'long' };
    const dateStr = now.toLocaleDateString('zh-CN', dateOptions);
    const timeStr = now.toLocaleTimeString('zh-CN', { hour12: false });
    
    const dateEl = document.getElementById('currentDate');
    const timeEl = document.getElementById('currentTime');
    
    if (dateEl) dateEl.textContent = dateStr;
    if (timeEl) timeEl.textContent = timeStr;
  } catch (err) {
    Logger.error('更新时间失败', err);
  }
}

// ========================================
// 粒子效果
// ========================================
function initParticles() {
  try {
    const container = document.getElementById('particles');
    if (!container) {
      Logger.warn('粒子容器不存在');
      return;
    }
    
    const particleCount = 30;
    Logger.info(`初始化粒子效果, 共${particleCount}个粒子`);
    
    for (let i = 0; i < particleCount; i++) {
      const particle = document.createElement('div');
      particle.className = 'particle';
      particle.style.left = Math.random() * 100 + '%';
      particle.style.animationDelay = Math.random() * 15 + 's';
      particle.style.animationDuration = (10 + Math.random() * 10) + 's';
      container.appendChild(particle);
    }
  } catch (err) {
    Logger.error('初始化粒子效果失败', err);
  }
}

// ========================================
// ECharts 通用配置
// ========================================
const baseChartOption = {
  backgroundColor: 'transparent',
  textStyle: {
    color: 'rgba(255, 255, 255, 0.7)',
    fontFamily: 'Microsoft YaHei'
  },
  grid: {
    left: '10%',
    right: '10%',
    top: '15%',
    bottom: '15%',
    containLabel: true
  }
};

/**
 * 安全初始化图表
 * @param {string} containerId - 容器ID
 * @param {string} chartName - 图表名称
 * @returns {Object|null} ECharts实例
 */
function safeInitChart(containerId, chartName) {
  const container = validateElement(containerId);
  if (!container) {
    Logger.error(`图表容器不存在: ${containerId}`);
    return null;
  }
  
  if (typeof echarts === 'undefined') {
    Logger.error('ECharts库未加载');
    return null;
  }
  
  try {
    showLoading(containerId);
    const chart = echarts.init(container);
    Logger.info(`图表初始化成功: ${chartName}`);
    return chart;
  } catch (err) {
    Logger.error(`图表初始化失败: ${chartName}`, err);
    return null;
  }
}

// ========================================
// 图表初始化函数
// ========================================

// 1. GDP柱状图
function initGDPChart(year = currentYear) {
  const chart = safeInitChart('chartGDP', 'GDP柱状图');
  if (!chart) return null;
  
  try {
    const data = YEAR_DATA[year].gdp;
    
    const option = {
      ...baseChartOption,
      tooltip: {
        trigger: 'axis',
        backgroundColor: 'rgba(13, 33, 55, 0.9)',
        borderColor: CONFIG.colors.primary,
        textStyle: { color: '#fff' }
      },
      xAxis: {
        type: 'category',
        data: data.map(d => d.name),
        axisLine: { lineStyle: { color: 'rgba(0, 212, 255, 0.3)' } },
        axisLabel: { color: 'rgba(255, 255, 255, 0.7)', fontSize: 11, rotate: 30 },
        axisTick: { show: false }
      },
      yAxis: {
        type: 'value',
        name: '亿元',
        nameTextStyle: { color: 'rgba(255, 255, 255, 0.5)' },
        axisLine: { show: false },
        axisLabel: { color: 'rgba(255, 255, 255, 0.5)' },
        splitLine: { lineStyle: { color: 'rgba(0, 212, 255, 0.1)' } }
      },
      series: [{
        type: 'bar',
        data: data.map(d => d.value),
        barWidth: '50%',
        itemStyle: {
          color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
            { offset: 0, color: CONFIG.colors.primary },
            { offset: 1, color: 'rgba(0, 212, 255, 0.2)' }
          ]),
          borderRadius: [4, 4, 0, 0]
        },
        emphasis: {
          itemStyle: {
            color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
              { offset: 0, color: CONFIG.colors.secondary },
              { offset: 1, color: CONFIG.colors.primary }
            ])
          }
        }
      }]
    };
    
    chart.setOption(option);
    hideLoading('chartGDP');
    return chart;
  } catch (err) {
    Logger.error('GDP柱状图配置失败', err);
    return null;
  }
}

// 2. 人口增长折线图
function initPopulationChart(year = currentYear) {
  const chart = safeInitChart('chartPopulation', '人口增长折线图');
  if (!chart) return null;
  
  try {
    const yearIndex = YEAR_DATA[year].populationIndex;
    const years = ['2019', '2020', '2021', '2022', '2023', '2024', '2025'];
    const allPopulation = [734.5, 751.8, 774.2, 798.6, 826.5, 857.3, 887.7];
    const allGrowth = [2.1, 2.4, 3.0, 3.2, 3.5, 3.7, 3.5];
    const displayYears = years.slice(0, yearIndex + 3);
    const population = allPopulation.slice(0, yearIndex + 3);
    const growth = allGrowth.slice(0, yearIndex + 3);
    
    const option = {
      ...baseChartOption,
      tooltip: {
        trigger: 'axis',
        backgroundColor: 'rgba(13, 33, 55, 0.9)',
        borderColor: CONFIG.colors.primary,
        textStyle: { color: '#fff' }
      },
      legend: {
        data: ['常住人口', '增长率(%)'],
        textStyle: { color: 'rgba(255, 255, 255, 0.7)' },
        top: 5,
        right: 10
      },
      xAxis: {
        type: 'category',
        data: displayYears,
        axisLine: { lineStyle: { color: 'rgba(0, 212, 255, 0.3)' } },
        axisLabel: { color: 'rgba(255, 255, 255, 0.7)' },
        axisTick: { show: false }
      },
      yAxis: [
        {
          type: 'value',
          name: '万人',
          nameTextStyle: { color: 'rgba(255, 255, 255, 0.5)' },
          axisLine: { show: false },
          axisLabel: { color: 'rgba(255, 255, 255, 0.5)' },
          splitLine: { lineStyle: { color: 'rgba(0, 212, 255, 0.1)' } }
        },
        {
          type: 'value',
          nameTextStyle: { color: 'rgba(255, 255, 255, 0.5)' },
          axisLine: { show: false },
          axisLabel: { 
            color: 'rgba(255, 255, 255, 0.5)',
            formatter: '{value}%'
          },
          splitLine: { show: false }
        }
      ],
      series: [
        {
          name: '常住人口',
          type: 'line',
          data: population,
          smooth: true,
          symbol: 'circle',
          symbolSize: 8,
          lineStyle: { color: CONFIG.colors.primary, width: 3 },
          itemStyle: { color: CONFIG.colors.primary },
          areaStyle: {
            color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
              { offset: 0, color: 'rgba(0, 212, 255, 0.3)' },
              { offset: 1, color: 'rgba(0, 212, 255, 0.05)' }
            ])
          }
        },
        {
          name: '增长率(%)',
          type: 'line',
          yAxisIndex: 1,
          data: growth,
          smooth: true,
          symbol: 'diamond',
          symbolSize: 8,
          lineStyle: { color: CONFIG.colors.gold, width: 2 },
          itemStyle: { color: CONFIG.colors.gold }
        }
      ]
    };
    
    chart.setOption(option);
    hideLoading('chartPopulation');
    return chart;
  } catch (err) {
    Logger.error('人口增长折线图配置失败', err);
    return null;
  }
}

// 3. 固定资产投资
function initInvestmentChart(year = currentYear) {
  const chart = safeInitChart('chartInvestment', '固定资产投资图');
  if (!chart) return null;
  
  try {
    const months = ['1月', '2月', '3月', '4月', '5月', '6月', '7月', '8月', '9月', '10月', '11月', '12月'];
    const currentYearData = YEAR_DATA[year].investment;
    const prevYearData = YEAR_DATA[year - 1] ? YEAR_DATA[year - 1].investment : currentYearData.map(v => v * 0.8);
    
    const option = {
      ...baseChartOption,
      tooltip: {
        trigger: 'axis',
        backgroundColor: 'rgba(13, 33, 55, 0.9)',
        borderColor: CONFIG.colors.primary,
        textStyle: { color: '#fff' }
      },
      legend: {
        data: [`${year - 1}年`, `${year}年`],
        textStyle: { color: 'rgba(255, 255, 255, 0.7)' },
        top: 5,
        right: 10
      },
      xAxis: {
        type: 'category',
        data: months,
        axisLine: { lineStyle: { color: 'rgba(0, 212, 255, 0.3)' } },
        axisLabel: { color: 'rgba(255, 255, 255, 0.7)', fontSize: 10 },
        axisTick: { show: false }
      },
      yAxis: {
        type: 'value',
        name: '亿元',
        nameTextStyle: { color: 'rgba(255, 255, 255, 0.5)' },
        axisLine: { show: false },
        axisLabel: { color: 'rgba(255, 255, 255, 0.5)' },
        splitLine: { lineStyle: { color: 'rgba(0, 212, 255, 0.1)' } }
      },
      series: [
        {
          name: `${year - 1}年`,
          type: 'line',
          data: prevYearData,
          smooth: true,
          lineStyle: { color: 'rgba(168, 85, 247, 0.5)', width: 2 },
          itemStyle: { color: CONFIG.colors.accent },
          areaStyle: {
            color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
              { offset: 0, color: 'rgba(168, 85, 247, 0.2)' },
              { offset: 1, color: 'rgba(168, 85, 247, 0.02)' }
            ])
          }
        },
        {
          name: `${year}年`,
          type: 'line',
          data: currentYearData,
          smooth: true,
          lineStyle: { color: CONFIG.colors.success, width: 3 },
          itemStyle: { color: CONFIG.colors.success },
          areaStyle: {
            color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
              { offset: 0, color: 'rgba(34, 197, 94, 0.3)' },
              { offset: 1, color: 'rgba(34, 197, 94, 0.05)' }
            ])
          }
        }
      ]
    };
    
    chart.setOption(option);
    hideLoading('chartInvestment');
    return chart;
  } catch (err) {
    Logger.error('固定资产投资图配置失败', err);
    return null;
  }
}

// 4. 中央雷达图
function initMapChart() {
  const chart = safeInitChart('chartMap', '发展雷达图');
  if (!chart) return null;
  
  try {
    const option = {
      ...baseChartOption,
      tooltip: {
        backgroundColor: 'rgba(13, 33, 55, 0.9)',
        borderColor: CONFIG.colors.primary,
        textStyle: { color: '#fff' }
      },
      radar: {
        indicator: [
          { name: '经济发展', max: 100 },
          { name: '基础设施', max: 100 },
          { name: '生态环境', max: 100 },
          { name: '社会民生', max: 100 },
          { name: '科技创新', max: 100 },
          { name: '对外开放', max: 100 }
        ],
        center: ['50%', '55%'],
        radius: '65%',
        startAngle: 90,
        splitNumber: 4,
        shape: 'polygon',
        axisName: {
          color: 'rgba(255, 255, 255, 0.8)',
          fontSize: 13,
          fontWeight: 'bold'
        },
        splitArea: {
          areaStyle: {
            color: ['rgba(0, 212, 255, 0.05)', 'rgba(0, 212, 255, 0.1)', 
                    'rgba(0, 212, 255, 0.15)', 'rgba(0, 212, 255, 0.2)']
          }
        },
        axisLine: { lineStyle: { color: 'rgba(0, 212, 255, 0.3)' } },
        splitLine: { lineStyle: { color: 'rgba(0, 212, 255, 0.3)' } }
      },
      series: [{
        type: 'radar',
        data: [
          {
            value: [92, 88, 85, 90, 78, 82],
            name: '南宁市发展指数',
            symbol: 'circle',
            symbolSize: 8,
            lineStyle: { color: CONFIG.colors.primary, width: 2 },
            itemStyle: { color: CONFIG.colors.primary },
            areaStyle: {
              color: new echarts.graphic.RadialGradient(0.5, 0.5, 1, [
                { offset: 0, color: 'rgba(0, 212, 255, 0.5)' },
                { offset: 1, color: 'rgba(0, 212, 255, 0.1)' }
              ])
            }
          },
          {
            value: [85, 80, 82, 85, 70, 75],
            name: '全国平均',
            symbol: 'circle',
            symbolSize: 6,
            lineStyle: { color: CONFIG.colors.accent, width: 2, type: 'dashed' },
            itemStyle: { color: CONFIG.colors.accent },
            areaStyle: { color: 'rgba(168, 85, 247, 0.1)' }
          }
        ]
      }],
      legend: {
        data: ['南宁市发展指数', '全国平均'],
        bottom: 10,
        textStyle: { color: 'rgba(255, 255, 255, 0.7)' }
      }
    };
    
    chart.setOption(option);
    hideLoading('chartMap');
    return chart;
  } catch (err) {
    Logger.error('发展雷达图配置失败', err);
    return null;
  }
}

// 5. 产业结构饼图
function initIndustryChart(year = currentYear) {
  const chart = safeInitChart('chartIndustry', '产业结构饼图');
  if (!chart) return null;
  
  try {
    const data = YEAR_DATA[year].industry;
    
    const option = {
      ...baseChartOption,
      tooltip: {
        trigger: 'item',
        backgroundColor: 'rgba(13, 33, 55, 0.9)',
        borderColor: CONFIG.colors.primary,
        textStyle: { color: '#fff' },
        formatter: '{b}: {c}% ({d}%)'
      },
      legend: {
        orient: 'vertical',
        right: 10,
        top: 'center',
        textStyle: { color: 'rgba(255, 255, 255, 0.7)' }
      },
      series: [{
        type: 'pie',
        radius: ['40%', '70%'],
        center: ['40%', '50%'],
        avoidLabelOverlap: false,
        itemStyle: {
          borderRadius: 8,
          borderColor: 'rgba(10, 22, 40, 0.8)',
          borderWidth: 2
        },
        label: {
          show: true,
          position: 'inside',
          formatter: '{c}%',
          fontSize: 12,
          fontWeight: 'bold',
          color: '#fff'
        },
        emphasis: {
          label: { show: true, fontSize: 14, fontWeight: 'bold' },
          itemStyle: { shadowBlur: 20, shadowColor: 'rgba(0, 212, 255, 0.5)' }
        },
        data: data.map((item, index) => ({
          ...item,
          itemStyle: {
            color: new echarts.graphic.LinearGradient(0, 0, 1, 1, [
              { offset: 0, color: CONFIG.chartColors[index] },
              { offset: 1, color: CONFIG.chartColors[index + 3] || CONFIG.chartColors[0] }
            ])
          }
        }))
      }]
    };
    
    chart.setOption(option);
    hideLoading('chartIndustry');
    return chart;
  } catch (err) {
    Logger.error('产业结构饼图配置失败', err);
    return null;
  }
}

// 6. 词云图
function initWordCloudChart() {
  const chart = safeInitChart('chartWordCloud', '热点词云图');
  if (!chart) return null;
  
  try {
    const words = [
      { name: '智慧城市', value: 100 },
      { name: '数字经济', value: 95 },
      { name: '绿城', value: 90 },
      { name: '中国-东盟', value: 88 },
      { name: '新能源', value: 85 },
      { name: '高铁枢纽', value: 82 },
      { name: '电子信息', value: 80 },
      { name: '文化旅游', value: 78 },
      { name: '生态宜居', value: 75 },
      { name: '科技创新', value: 72 },
      { name: '现代农业', value: 70 },
      { name: '会展中心', value: 68 },
      { name: '自贸试验区', value: 65 },
      { name: '临空经济', value: 63 },
      { name: '健康产业', value: 60 },
      { name: '民歌节', value: 58 },
      { name: '米粉文化', value: 55 },
      { name: '青秀山', value: 52 },
      { name: '邕江两岸', value: 50 },
      { name: '五象新区', value: 48 },
      { name: '跨境电商', value: 45 },
      { name: '港口物流', value: 42 },
      { name: '人才引进', value: 40 },
      { name: '营商环境', value: 38 }
    ];
    
    const option = {
      backgroundColor: 'transparent',
      tooltip: {
        show: true,
        backgroundColor: 'rgba(13, 33, 55, 0.9)',
        borderColor: CONFIG.colors.primary,
        textStyle: { color: '#fff' }
      },
      series: [{
        type: 'wordCloud',
        shape: 'circle',
        left: 'center',
        top: 'center',
        width: '90%',
        height: '90%',
        rotationRange: [-45, 45],
        rotationStep: 15,
        gridSize: 8,
        sizeRange: [12, 45],
        drawOutOfBound: false,
        textStyle: {
          fontFamily: 'Microsoft YaHei',
          fontWeight: 'bold',
          color: function() {
            return CONFIG.chartColors[Math.floor(Math.random() * CONFIG.chartColors.length)];
          }
        },
        emphasis: {
          textStyle: { shadowBlur: 10, shadowColor: CONFIG.colors.primary }
        },
        data: words
      }]
    };
    
    chart.setOption(option);
    hideLoading('chartWordCloud');
    return chart;
  } catch (err) {
    Logger.error('热点词云图配置失败', err);
    return null;
  }
}

// 7. 仪表盘
function initGaugeChart(year = currentYear) {
  const chart = safeInitChart('chartGauge', '发展指数仪表盘');
  if (!chart) return null;
  
  try {
    const gaugeValue = YEAR_DATA[year].gauge;
    
    const option = {
      backgroundColor: 'transparent',
      series: [
        {
          type: 'gauge',
          center: ['50%', '60%'],
          radius: '80%',
          startAngle: 200,
          endAngle: -20,
          min: 0,
          max: 100,
          splitNumber: 10,
          axisLine: { lineStyle: { width: 15, color: [[1, 'rgba(0, 212, 255, 0.15)']] } },
          axisTick: { show: false },
          splitLine: { show: false },
          axisLabel: { show: false },
          pointer: { show: false },
          detail: { show: false }
        },
        {
          type: 'gauge',
          center: ['50%', '60%'],
          radius: '80%',
          startAngle: 200,
          endAngle: -20,
          min: 0,
          max: 100,
          itemStyle: {
            color: new echarts.graphic.LinearGradient(0, 0, 1, 0, [
              { offset: 0, color: CONFIG.colors.primary },
              { offset: 0.5, color: CONFIG.colors.success },
              { offset: 1, color: CONFIG.colors.gold }
            ])
          },
          progress: { show: true, width: 15, roundCap: true },
          pointer: {
            icon: 'path://M12.8,0.7l12,40.1H0.7L12.8,0.7z',
            length: '60%',
            width: 10,
            offsetCenter: [0, '-10%'],
            itemStyle: {
              color: CONFIG.colors.primary,
              shadowColor: CONFIG.colors.primary,
              shadowBlur: 10
            }
          },
          axisLine: { lineStyle: { width: 15, color: [[1, 'rgba(0, 212, 255, 0.2)']] } },
          axisTick: { distance: -20, length: 6, lineStyle: { color: 'rgba(255, 255, 255, 0.3)', width: 1 } },
          splitLine: { distance: -25, length: 12, lineStyle: { color: 'rgba(255, 255, 255, 0.5)', width: 2 } },
          axisLabel: { distance: -35, color: 'rgba(255, 255, 255, 0.5)', fontSize: 10 },
          anchor: {
            show: true,
            size: 15,
            itemStyle: { borderColor: CONFIG.colors.primary, borderWidth: 2, shadowColor: CONFIG.colors.primary, shadowBlur: 10 }
          },
          title: { show: true, offsetCenter: [0, '70%'], fontSize: 14, color: 'rgba(255, 255, 255, 0.7)' },
          detail: {
            valueAnimation: true,
            offsetCenter: [0, '40%'],
            fontSize: 36,
            fontWeight: 'bold',
            color: CONFIG.colors.primary,
            formatter: '{value}',
            textShadowColor: CONFIG.colors.primary,
            textShadowBlur: 10
          },
          data: [{ value: gaugeValue, name: '综合发展指数' }]
        }
      ]
    };
    
    chart.setOption(option);
    hideLoading('chartGauge');
    return chart;
  } catch (err) {
    Logger.error('发展指数仪表盘配置失败', err);
    return null;
  }
}

// ========================================
// 年份切换 - 按钮事件绑定
// ========================================
function initYearSwitcher() {
  try {
    const switcher = document.getElementById('yearSwitcher');
    if (!switcher) {
      Logger.warn('年份切换器容器不存在');
      return;
    }
    
    const buttons = switcher.querySelectorAll('.year-btn');
    Logger.info(`初始化年份切换器, 共${buttons.length}个按钮`);
    
    buttons.forEach(button => {
      button.addEventListener('click', function() {
        const year = parseInt(this.dataset.year);
        if (year === currentYear) {
          Logger.debug(`年份${year}已是当前选中, 跳过`);
          return;
        }
        
        Logger.info(`切换到年份: ${year}`);
        
        buttons.forEach(btn => btn.classList.remove('active'));
        this.classList.add('active');
        
        currentYear = year;
        refreshAllContent();
      });
    });
  } catch (err) {
    Logger.error('初始化年份切换器失败', err);
  }
}

// ========================================
// 年份切换 - 刷新所有内容
// ========================================
function refreshAllContent() {
  try {
    Logger.info(`刷新年份${currentYear}所有内容...`);
    
    refreshCoreStats();
    refreshAllCharts();
    
    Logger.info('所有内容刷新完成');
  } catch (err) {
    Logger.error('刷新内容失败', err);
  }
}

// ========================================
// 年份切换 - 刷新核心统计数字动画
// ========================================
function refreshCoreStats() {
  try {
    const stats = YEAR_DATA[currentYear].coreStats;
    const statElements = document.querySelectorAll('.stat-value');
    
    Logger.info('刷新核心统计数字动画', stats);
    
    const values = [stats.gdp, stats.population, stats.urbanization, stats.area];
    
    statElements.forEach((el, index) => {
      if (values[index] !== undefined) {
        animateNumber(el, values[index]);
      }
    });
  } catch (err) {
    Logger.error('刷新核心统计数字失败', err);
  }
}

// ========================================
// 图表实例管理
// ========================================
let chartInstances = {};

/**
 * 初始化所有图表
 */
function initAllCharts() {
  Logger.info('开始初始化所有图表...');
  
  const chartInitFunctions = [
    { key: 'gdp', fn: initGDPChart, name: 'GDP柱状图' },
    { key: 'population', fn: initPopulationChart, name: '人口增长图' },
    { key: 'investment', fn: initInvestmentChart, name: '投资图' },
    { key: 'map', fn: initMapChart, name: '雷达图' },
    { key: 'industry', fn: initIndustryChart, name: '产业饼图' },
    { key: 'wordcloud', fn: initWordCloudChart, name: '词云图' },
    { key: 'gauge', fn: initGaugeChart, name: '仪表盘' }
  ];
  
  let successCount = 0;
  let failCount = 0;
  
  chartInitFunctions.forEach(({ key, fn, name }) => {
    try {
      const chart = fn();
      if (chart) {
        chartInstances[key] = chart;
        successCount++;
      } else {
        failCount++;
      }
    } catch (err) {
      Logger.error(`初始化${name}时发生异常`, err);
      failCount++;
    }
  });
  
  Logger.info(`图表初始化完成: 成功${successCount}个, 失败${failCount}个`);
}

/**
 * 刷新所有图表
 */
function refreshAllCharts() {
  try {
    Logger.info('刷新所有图表数据...');
    
    if (chartInstances.gdp) chartInstances.gdp.dispose();
    if (chartInstances.population) chartInstances.population.dispose();
    if (chartInstances.investment) chartInstances.investment.dispose();
    if (chartInstances.industry) chartInstances.industry.dispose();
    if (chartInstances.gauge) chartInstances.gauge.dispose();
    
    chartInstances.gdp = initGDPChart(currentYear);
    chartInstances.population = initPopulationChart(currentYear);
    chartInstances.investment = initInvestmentChart(currentYear);
    chartInstances.industry = initIndustryChart(currentYear);
    chartInstances.gauge = initGaugeChart(currentYear);
    
    Logger.info('图表数据刷新完成');
  } catch (err) {
    Logger.error('刷新图表数据失败', err);
  }
}

/**
 * 响应式调整
 */
function handleResize() {
  try {
    Object.values(chartInstances).forEach(chart => {
      if (chart && typeof chart.resize === 'function') {
        chart.resize();
      }
    });
    Logger.debug('图表尺寸已调整');
  } catch (err) {
    Logger.error('调整图表尺寸失败', err);
  }
}

// ========================================
// 主程序入口
// ========================================
document.addEventListener('DOMContentLoaded', function() {
  Logger.info('=== 南宁市智慧城市数据中心启动 ===');
  
  try {
    // 初始化时间
    updateTime();
    setInterval(updateTime, 1000);
    Logger.info('时间模块初始化完成');
    
    // 初始化粒子效果
    initParticles();
    
    // 初始化数字动画
    setTimeout(initNumberAnimations, 500);
    
    // 初始化年份切换器
    initYearSwitcher();
    
    // 初始化图表
    setTimeout(initAllCharts, 300);
    
    // 监听窗口大小变化
    window.addEventListener('resize', handleResize);
    
    Logger.info('=== 系统初始化完成 ===');
  } catch (err) {
    Logger.error('系统初始化失败', err);
  }
});

// 全局错误处理
window.onerror = function(msg, url, lineNo, columnNo, error) {
  Logger.error('全局错误捕获', { msg, url, lineNo, columnNo, error });
  return false;
};

window.onunhandledrejection = function(event) {
  Logger.error('未处理的Promise拒绝', event.reason);
};
