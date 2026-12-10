# AI经济模型平台架构

## 设计原则

1. 每个模型拥有独立输入、计算、版本和本地存储。
2. 上游修改不自动改变下游结果。
3. 模块间只通过显式JSON结果文件传递少量稳定字段。
4. 下游可以选择导入结果文件，也可以直接使用外部报价或实测数据。
5. SemiAnalysis公开内容用于结构参考，不将示例值标记为其付费数据。

## 模块边界

### Accelerator Cost

- 文件：`accelerator.html`
- 负责：裸片、HBM、先进封装、板级、制造质量、NRE和目标售价。
- 不负责：服务器、网络、液冷机架、Token产能及市场需求。
- 输出：`accelerator-cost-snapshot`。

### System BOM & TCO

- 文件：`system-bom.html`
- 负责：服务器、NVLink、网络、液冷、供电、机械和生命周期基础设施成本。
- 不负责：芯片内部成本及Token商业定价。
- 可导入：`accelerator-cost-snapshot`，仅写入当前方案的加速器模组单价。
- 输出：`system-bom-tco-snapshot`。

### AI Cloud Token Mode

- 文件：`token-mode.html`
- 负责：物理Token产能、可销售Token、单位COGS、TaaS定价、收入和贡献利润。
- 不负责：客户增长、留存和市场预算。
- 可导入：`system-bom-tco-snapshot`，仅作为基础设施成本输入。
- 输出：`token-mode-snapshot`。

### Tokenomics

- 文件：`tokenomics.html`
- 负责：客户分群、Token需求、价格、折扣、增长、留存和收入预测。
- 不负责：硬件BOM及底层推理成本计算。
- 可导入：`token-mode-snapshot`，仅作为可销售Token容量上限。
- 输出：`tokenomics-demand-snapshot`。

## 数据流

```text
Accelerator Cost
  └─ accelerator-cost-snapshot
       ↓ explicit import
System BOM & TCO
  └─ system-bom-tco-snapshot
       ↓ explicit import
AI Cloud Token Mode
  └─ token-mode-snapshot
       ↓ explicit import
Tokenomics
  └─ tokenomics-demand-snapshot
```

## 结果文件治理

每份结果文件应至少包含：

- `type`
- `version`
- `createdAt`
- 核心输入摘要
- 核心输出

结果文件是一次性的审计记录，不是实时数据绑定。下游导入后，上游继续变化不会影响已经建立的测算。


