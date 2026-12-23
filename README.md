# Universal QA Expert

版本 0.1.0。面向软件功能测试、UI/UX 审查、回归验证和发布质量评估。用 [SKILL.md](SKILL.md) 作为统一入口，按任务读取专业参考和报告模板。

## 按 Agent 能力加载

| Agent 能力 | 使用方式 |
|---|---|
| 原生支持 Agent Skills | 将 `SKILL.md`、`references/` 和 `templates/` 保持原有结构放入宿主的 Skill 目录，目录名为 `universal-qa-expert`。按宿主方式启用并调用。 |
| 能读取工作区文件或附件 | 提供 [SKILL.md](SKILL.md) 并要求按它执行。将参考和模板放在同级目录，或按需提供附件。 |
| 仅接受文本 | 将 [SKILL.md](SKILL.md) 全文放入提示词，再附任务和可提供的需求、截图、日志或结果。需要某份参考或模板时可追加其内容。 |

浏览器、HTTP、文件、数据库及命令能力由宿主和当前权限决定。缺少工具时仍可做静态审查或设计用例。需要实测但缺少前置条件的场景按 `BLOCKED` 记录，证据不足以支撑结论时按入口规则判定。[Agent Skills 规范](https://agentskills.io/specification)

## 在 Codex 安装

选择项目级 `<project>/.agents/skills/universal-qa-expert/` 或用户级 `~/.agents/skills/universal-qa-expert/`。项目级安装可让同一项目复用，用户级安装适用于当前用户的多个项目。[Codex Skills 文档](https://developers.openai.com/codex/skills)

例如，下载或克隆本仓库后，在目标项目根目录运行以下 PowerShell 命令。将第一行替换为本仓库的实际路径。

```powershell
$qaSkillSource = 'C:/path/to/Universal-QA-Expert-Skill'
$qaSkillTarget = Join-Path (Get-Location) '.agents/skills/universal-qa-expert'
New-Item -ItemType Directory -Force -Path $qaSkillTarget | Out-Null
Copy-Item -LiteralPath (Join-Path $qaSkillSource 'SKILL.md') -Destination $qaSkillTarget
Copy-Item -LiteralPath (Join-Path $qaSkillSource 'references'), (Join-Path $qaSkillSource 'templates') -Destination $qaSkillTarget -Recurse
```

使用用户级安装时，将第二行改为 `$qaSkillTarget = Join-Path $HOME '.agents/skills/universal-qa-expert'`。安装后打开目标项目的 Codex 会话，在技能选择器中确认能找到 `universal-qa-expert`，或在任务开头输入 `$universal-qa-expert` 显式调用。

## 提交一项测试任务

提供目标、预期依据、允许操作的环境及所需交付。下面的例子也可用于手动加载。原生调用时在开头加 `$universal-qa-expert`。

> 按已提供的 Universal QA Expert 指南检查测试环境中的库存出库流程。可用库存为 3 件，超过库存时应拒绝且库存保持 3。允许写入当前测试夹具。请分别验证业务结果和错误提示，记录步骤、实际结果、证据和未执行项。

可显式指定 `FUNCTIONAL`、`UI/UX`、`REGRESSION` 或 `FULL AUDIT`。运行本仓库的简易页面见 [Vue + Bootstrap 示例](examples/web-application.md)。能力盲测见 [评测流程](evaluation/evaluation-cases.md)。

## 目录和版本

```text
SKILL.md         任务模式、执行约束和证据判定
references/      专业测试方法与工具适配
templates/       六份用例、报告和记录模板
examples/        Web、API 和工具冒烟示例
evaluation/      评测项目、测试协议和实际结果
scripts/         预留文件
BUILD-STATUS.md  分阶段验收与限制
```

0.1.0 包含四种工作模式、功能与 UI/UX 双方向参考、工具适配、六份模板和盲测结果。安装只需入口、参考和模板。具体宿主及运行能力的实测范围见 [建设状态](BUILD-STATUS.md) 和 [评测报告](evaluation/evaluation-report.md)。
