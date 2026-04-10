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
// 年份数据配置
// ========================================
const YEAR_DATA = {
  2021: {
    coreStats: {
      gdp: 5120.9,
      population: 774.2,
      urbanization: 94.2,
      area: 2086
    },
    gdp: [
      { name: '青秀区', value: 1580 },
      { name: '兴宁区', value: 590 },
      { name: '西乡塘区', value: 800 },
      { name: '江南区', value: 680 },
      { name: '良庆区', value: 560 },
      { name: '邕宁区', value: 360 },
      { name: '武鸣区', value: 320 }
    ],
    population: {
      years: ['2016', '2017', '2018', '2019', '2020', '2021'],
      population: [666.1, 685.3, 706.3, 734.5, 751.8, 774.2],
      growth: [1.8, 2.9, 3.1, 4.0, 2.4, 3.0]
    },
    investment: {
      months: ['1月', '2月', '3月', '4月', '5月', '6月', '7月', '8月', '9月', '10月', '11月', '12月'],
      current: [150, 180, 240, 280, 310, 340, 380, 350, 370, 410, 440, 480],
      previous: [120, 150, 200, 230, 260, 290, 320, 300, 320, 350, 380, 420]
    },
    industry: [
      { value: 10.5, name: '第一产业' },
      { value: 32.8, name: '第二产业' },
      { value: 56.7, name: '第三产业' }
    ],
    radar: {
      nanning: [85, 80, 82, 85, 70, 75],
      national: [80, 75, 78, 80, 65, 70]
    },
    gauge: 78.5
  },
  2022: {
    coreStats: {
      gdp: 5478.3,
      population: 798.6,
      urbanization: 95.8,
      area: 2152
    },
    gdp: [
      { name: '青秀区', value: 1700 },
      { name: '兴宁区', value: 635 },
      { name: '西乡塘区', value: 860 },
      { name: '江南区', value: 730 },
      { name: '良庆区', value: 605 },
      { name: '邕宁区', value: 390 },
      { name: '武鸣区', value: 350 }
    ],
    population: {
      years: ['2017', '2018', '2019', '2020', '2021', '2022'],
      population: [685.3, 706.3, 734.5, 751.8, 774.2, 798.6],
      growth: [2.9, 3.1, 4.0, 2.4, 3.0, 3.2]
    },
    investment: {
      months: ['1月', '2月', '3月', '4月', '5月', '6月', '7月', '8月', '9月', '10月', '11月', '12月'],
      current: [165, 195, 260, 300, 330, 360, 400, 370, 390, 430, 460, 500],
      previous: [150, 180, 240, 280, 310, 340, 380, 350, 370, 410, 440, 480]
    },
    industry: [
      { value: 9.2, name: '第一产业' },
      { value: 30.5, name: '第二产业' },
      { value: 60.3, name: '第三产业' }
    ],
    radar: {
      nanning: [88, 84, 83, 87, 74, 78],
      national: [82, 77, 79, 82, 67, 72]
    },
    gauge: 82.3
  },
  2023: {
    coreStats: {
      gdp: 5834.2,
      population: 887.7,
      urbanization: 98.5,
      area: 2218
    },
    gdp: [
      { name: '青秀区', value: 1820 },
      { name: '兴宁区', value: 680 },
      { name: '西乡塘区', value: 920 },
      { name: '江南区', value: 780 },
      { name: '良庆区', value: 650 },
      { name: '邕宁区', value: 420 },
      { name: '武鸣区', value: 380 }
    ],
    population: {
      years: ['2018', '2019', '2020', '2021', '2022', '2023'],
      population: [706.3, 734.5, 751.8, 774.2, 798.6, 887.7],
      growth: [3.1, 4.0, 2.4, 3.0, 3.2, 3.5]
    },
    investment: {
      months: ['1月', '2月', '3月', '4月', '5月', '6月', '7月', '8月', '9月', '10月', '11月', '12月'],
      current: [180, 210, 280, 320, 350, 380, 420, 390, 410, 450, 480, 520],
      previous: [165, 195, 260, 300, 330, 360, 400, 370, 390, 430, 460, 500]
    },
    industry: [
      { value: 8.2, name: '第一产业' },
      { value: 28.5, name: '第二产业' },
      { value: 63.3, name: '第三产业' }
    ],
    radar: {
      nanning: [92, 88, 85, 90, 78, 82],
      national: [85, 80, 82, 85, 70, 75]
    },
    gauge: 86.5
  }
};

// 当前选中年份
let currentYear = 2023;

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

/**
 * 更新核心统计数据
 */
function updateCoreStats() {
  try {
    const stats = YEAR_DATA[currentYear].coreStats;

    const gdpEl = document.getElementById('stat-gdp');
    const popEl = document.getElementById('stat-population');
    const urbanEl = document.getElementById('stat-urban');
    const areaEl = document.getElementById('stat-area');

    if (gdpEl) {
      gdpEl.dataset.target = stats.gdp;
      animateNumber(gdpEl, stats.gdp);
    }
    if (popEl) {
      popEl.dataset.target = stats.population;
      animateNumber(popEl, stats.population);
    }
    if (urbanEl) {
      urbanEl.dataset.target = stats.urbanization;
      animateNumber(urbanEl, stats.urbanization);
    }
    if (areaEl) {
      areaEl.dataset.target = stats.area;
      animateNumber(areaEl, stats.area);
    }

    Logger.info(`核心数据已更新至 ${currentYear}年`);
  } catch (err) {
    Logger.error('更新核心数据失败', err);
  }
}

/**
 * 切换年份
 * @param {number} year - 目标年份
 */
function switchYear(year) {
  if (!YEAR_DATA[year]) {
    Logger.warn(`年份 ${year} 数据不存在`);
    return;
  }

  currentYear = year;
  Logger.info(`切换到 ${year}年`);

  // 更新按钮状态
  document.querySelectorAll('.year-btn').forEach(btn => {
    btn.classList.remove('active');
    if (parseInt(btn.dataset.year) === year) {
      btn.classList.add('active');
    }
  });

  // 更新核心数据
  updateCoreStats();

  // 更新所有图表数据（平滑过渡，不销毁重建）
  updateAllCharts();
}

/**
 * 初始化年份切换器
 */
function initYearSelector() {
  try {
    const buttons = document.querySelectorAll('.year-btn');
    buttons.forEach(btn => {
      btn.addEventListener('click', function() {
        const year = parseInt(this.dataset.year);
        if (year !== currentYear) {
          switchYear(year);
        }
      });
    });
    Logger.info('年份切换器初始化完成');
  } catch (err) {
    Logger.error('初始化年份切换器失败', err);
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
function initGDPChart() {
  const chart = safeInitChart('chartGDP', 'GDP柱状图');
  if (!chart) return null;

  chartInstances.gdp = chart;
  updateGDPChart();
  return chart;
}

function updateGDPChart() {
  if (!chartInstances.gdp) return;
  
  try {
    const data = YEAR_DATA[currentYear].gdp;
    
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
        },
        animationDuration: 800,
        animationEasing: 'cubicOut'
      }]
    };
    
    chartInstances.gdp.setOption(option, true);
    hideLoading('chartGDP');
  } catch (err) {
    Logger.error('GDP柱状图更新失败', err);
  }
}

// 2. 人口增长折线图
function initPopulationChart() {
  const chart = safeInitChart('chartPopulation', '人口增长折线图');
  if (!chart) return null;

  chartInstances.population = chart;
  updatePopulationChart();
  return chart;
}

function updatePopulationChart() {
  if (!chartInstances.population) return;
  
  try {
    const popData = YEAR_DATA[currentYear].population;
    const years = popData.years;
    const population = popData.population;
    const growth = popData.growth;
    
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
        data: years,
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
          },
          animationDuration: 800,
          animationEasing: 'cubicOut'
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
          itemStyle: { color: CONFIG.colors.gold },
          animationDuration: 800,
          animationEasing: 'cubicOut'
        }
      ]
    };
    
    chartInstances.population.setOption(option, true);
    hideLoading('chartPopulation');
  } catch (err) {
    Logger.error('人口增长折线图更新失败', err);
  }
}

// 3. 固定资产投资
function initInvestmentChart() {
  const chart = safeInitChart('chartInvestment', '固定资产投资图');
  if (!chart) return null;

  chartInstances.investment = chart;
  updateInvestmentChart();
  return chart;
}

function updateInvestmentChart() {
  if (!chartInstances.investment) return;
  
  try {
    const invData = YEAR_DATA[currentYear].investment;
    const months = invData.months;
    const prevYear = currentYear - 1;
    const dataCurrent = invData.current;
    const dataPrevious = invData.previous;
    
    const option = {
      ...baseChartOption,
      tooltip: {
        trigger: 'axis',
        backgroundColor: 'rgba(13, 33, 55, 0.9)',
        borderColor: CONFIG.colors.primary,
        textStyle: { color: '#fff' }
      },
      legend: {
        data: [prevYear + '年', currentYear + '年'],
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
          name: prevYear + '年',
          type: 'line',
          data: dataPrevious,
          smooth: true,
          lineStyle: { color: 'rgba(168, 85, 247, 0.5)', width: 2 },
          itemStyle: { color: CONFIG.colors.accent },
          areaStyle: {
            color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
              { offset: 0, color: 'rgba(168, 85, 247, 0.2)' },
              { offset: 1, color: 'rgba(168, 85, 247, 0.02)' }
            ])
          },
          animationDuration: 800,
          animationEasing: 'cubicOut'
        },
        {
          name: currentYear + '年',
          type: 'line',
          data: dataCurrent,
          smooth: true,
          lineStyle: { color: CONFIG.colors.success, width: 3 },
          itemStyle: { color: CONFIG.colors.success },
          areaStyle: {
            color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
              { offset: 0, color: 'rgba(34, 197, 94, 0.3)' },
              { offset: 1, color: 'rgba(34, 197, 94, 0.05)' }
            ])
          },
          animationDuration: 800,
          animationEasing: 'cubicOut'
        }
      ]
    };
    
    chartInstances.investment.setOption(option, true);
    hideLoading('chartInvestment');
  } catch (err) {
    Logger.error('固定资产投资图更新失败', err);
  }
}

// 4. 中央雷达图
function initMapChart() {
  const chart = safeInitChart('chartMap', '发展雷达图');
  if (!chart) return null;

  chartInstances.map = chart;
  updateMapChart();
  return chart;
}

function updateMapChart() {
  if (!chartInstances.map) return;
  
  try {
    const radarData = YEAR_DATA[currentYear].radar;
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
            value: radarData.nanning,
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
            value: radarData.national,
            name: '全国平均',
            symbol: 'circle',
            symbolSize: 6,
            lineStyle: { color: CONFIG.colors.accent, width: 2, type: 'dashed' },
            itemStyle: { color: CONFIG.colors.accent },
            areaStyle: { color: 'rgba(168, 85, 247, 0.1)' }
          }
        ],
        animationDuration: 800,
        animationEasing: 'cubicOut'
      }],
      legend: {
        data: ['南宁市发展指数', '全国平均'],
        bottom: 10,
        textStyle: { color: 'rgba(255, 255, 255, 0.7)' }
      }
    };
    
    chartInstances.map.setOption(option, true);
    hideLoading('chartMap');
  } catch (err) {
    Logger.error('发展雷达图更新失败', err);
  }
}

// 5. 产业结构饼图
function initIndustryChart() {
  const chart = safeInitChart('chartIndustry', '产业结构饼图');
  if (!chart) return null;

  chartInstances.industry = chart;
  updateIndustryChart();
  return chart;
}

function updateIndustryChart() {
  if (!chartInstances.industry) return;
  
  try {
    const data = YEAR_DATA[currentYear].industry;
    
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
        })),
        animationDuration: 800,
        animationEasing: 'cubicOut'
      }]
    };
    
    chartInstances.industry.setOption(option, true);
    hideLoading('chartIndustry');
  } catch (err) {
    Logger.error('产业结构饼图更新失败', err);
  }
}

// 6. 词云图
function initWordCloudChart() {
  const chart = safeInitChart('chartWordCloud', '热点词云图');
  if (!chart) return null;

  chartInstances.wordCloud = chart;
  updateWordCloudChart();
  return chart;
}

function updateWordCloudChart() {
  if (!chartInstances.wordCloud) return;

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

    chartInstances.wordCloud.setOption(option, true);
    hideLoading('chartWordCloud');
  } catch (err) {
    Logger.error('热点词云图更新失败', err);
  }
}

// 7. 仪表盘
function initGaugeChart() {
  const chart = safeInitChart('chartGauge', '发展指数仪表盘');
  if (!chart) return null;

  chartInstances.gauge = chart;
  updateGaugeChart();
  return chart;
}

function updateGaugeChart() {
  if (!chartInstances.gauge) return;

  try {
    const gaugeValue = YEAR_DATA[currentYear].gauge;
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
          data: [{ value: gaugeValue, name: '综合发展指数' }],
          animationDuration: 1000,
          animationEasing: 'cubicOut'
        }
      ]
    };

    chartInstances.gauge.setOption(option, true);
    hideLoading('chartGauge');
  } catch (err) {
    Logger.error('发展指数仪表盘更新失败', err);
  }
}

// ========================================
// 图表实例管理
// ========================================
let charts = [];
let chartInstances = {
  gdp: null,
  population: null,
  investment: null,
  map: null,
  industry: null,
  wordCloud: null,
  gauge: null
};

/**
 * 更新所有图表数据
 */
function updateAllCharts() {
  Logger.info('开始更新所有图表数据...');

  // 更新GDP柱状图
  if (chartInstances.gdp) {
    updateGDPChart();
  }

  // 更新人口增长折线图
  if (chartInstances.population) {
    updatePopulationChart();
  }

  // 更新固定资产投资图
  if (chartInstances.investment) {
    updateInvestmentChart();
  }

  // 更新雷达图
  if (chartInstances.map) {
    updateMapChart();
  }

  // 更新产业结构饼图
  if (chartInstances.industry) {
    updateIndustryChart();
  }

  // 更新仪表盘
  if (chartInstances.gauge) {
    updateGaugeChart();
  }

  Logger.info('所有图表数据更新完成');
}

/**
 * 初始化所有图表
 */
function initAllCharts() {
  Logger.info('开始初始化所有图表...');

  const chartInitFunctions = [
    { fn: initGDPChart, name: 'GDP柱状图', key: 'gdp' },
    { fn: initPopulationChart, name: '人口增长图', key: 'population' },
    { fn: initInvestmentChart, name: '投资图', key: 'investment' },
    { fn: initMapChart, name: '雷达图', key: 'map' },
    { fn: initIndustryChart, name: '产业饼图', key: 'industry' },
    { fn: initWordCloudChart, name: '词云图', key: 'wordCloud' },
    { fn: initGaugeChart, name: '仪表盘', key: 'gauge' }
  ];

  let successCount = 0;
  let failCount = 0;

  chartInitFunctions.forEach(({ fn, name, key }) => {
    try {
      const chart = fn();
      if (chart) {
        charts.push(chart);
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
 * 响应式调整
 */
function handleResize() {
  try {
    charts.forEach(chart => {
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

    // 初始化年份切换器
    initYearSelector();

    // 初始化数字动画
    setTimeout(initNumberAnimations, 500);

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
