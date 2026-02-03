# x-alerter 🦞
通用的 Telemetry 上报与电话告警中台。

## 快速开始
1. 配置环境：
   `cp .env.example .env` 并填入腾讯云 APM Token。
2. 安装依赖：
   `npm install`
3. 启动中台：
   `npm start`

## 如何上报
### 1. 内置场景 (Scenarios)
在 `src/scenarios/` 下添加 `.js` 文件，使用标准 OTel API 记录指标。

### 2. 外部触发 (Gateway)
任何脚本只需发送 HTTP POST 请求到 `localhost:18080/report`：
```bash
curl -X POST http://localhost:18080/report \
     -d '{"metric":"my_task_status","value":2,"tags":{"env":"prod"}}'
```

## 告警触发
在腾讯云 APM 控制台，针对上报的指标名设置告警规则，并选择“语音通知”。
