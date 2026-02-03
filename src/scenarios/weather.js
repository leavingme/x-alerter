const opentelemetry = require("@opentelemetry/api");

const meter = opentelemetry.metrics.getMeter('weather-service');
const weatherGauge = meter.createGauge('weather_status_code');

async function checkWeather() {
  // 模拟逻辑
  const isRaining = Math.random() > 0.8; 
  const code = isRaining ? 2 : 0;

  weatherGauge.record(code, { 'city': 'singapore' });
  console.log(`[Weather] 指标记录: ${code} (${new Date().toLocaleTimeString()})`);
}

// 每分钟执行
setInterval(checkWeather, 60000);
checkWeather();
