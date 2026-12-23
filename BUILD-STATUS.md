# Universal QA Expert 建设状态

依据 [建设总路线](1.建设总路线.md) 和 [Skill 建设总方案](<2.Skill 建设总方案.md>)。每一阶段先核实现状，再实施并验收。

| 阶段 | 状态 | 结果或下一步 |
|---|---|---|
| Phase 0 现状审计 | PASSED | 已盘点仓库和引用，并在本机 Codex 复现入口加载故障。 |
| Phase 1 核心入口 | PASSED | Codex 已发现入口，四种模式的实际调用均按预期分流。 |
| Phase 2 专业知识 | PASSED | 九份专业参考已补齐。Codex 实际读取两份核心参考，并分别产出针对性的场景。 |
| Phase 3 执行能力 | PASSED | 工具矩阵所列路径完成隔离验收。API 默认直测后端接口。 |
| Phase 4 报告与证据 | PASSED | 六份模板和引用已验收。关键场景缺证的报告复测返回 INCONCLUSIVE。 |
| Phase 5 辅助脚本 | PASSED | 现有工具及 smoke 示例已覆盖当前执行需求，暂不新增通用辅助脚本。 |
| Phase 6 能力评测 | PASSED | 功能 7/7、UI/UX 4/6，回归 3/3。两场发现测试根据已保存证据另开会话收尾。 |
| Phase 7 安装交付 | PASSED | 0.1.0 安装、使用、版本和兼容性说明已完成。Codex 项目级装载与纯文本入口已实测。 |

## Phase 0 审计

- 仓库根目录是 Skill 源目录，沿用现有布局。交付阶段验证将该目录作为 `universal-qa-expert` 安装到宿主的 Skill 搜索路径。
- [SKILL.md](SKILL.md) 已包含角色、四种模式、功能与 UI/UX 检查维度、独立验证、测试状态及报告骨架。模式限定与通用执行顺序冲突，关键覆盖不足时的最终判定存在歧义。
- 九份 `references/` 均可通过入口声明的路径定位。九份参考、六份 `templates/`、三份 `scripts/` 和三份 `examples/` 均为空。模板缺少逐项路由。仓库尚无评测项目及安装、用法和版本说明。
- 本机为 Windows，Codex CLI 版本为 `0.180.0-alpha.5`，具备 Git、Python 和 Node.js。将原版入口复制到临时项目的 `.agents/skills/universal-qa-expert/` 后，实际调用 Codex App Server 的 `skills/list`，返回 `missing YAML frontmatter delimited by ---`。原版文件在起始分隔符之前存在空行。[Codex Skills 官方文档](https://developers.openai.com/codex/skills)
- 保留现有角色、风险导向、功能与 UI/UX 检查思路。入口承担全局约束及路由，专业细节分阶段进入参考文件，模板承担交付格式。工具适配优先复用项目已有工具，脚本和可选宿主元数据由实际用途决定。

## Phase 1 验收

- 使用同一 Codex CLI 在临时 Git 项目内复测。`skills/list` 列出项目级 `universal-qa-expert`，状态为 enabled。
- 使用隔离项目和只读方式分别运行四次 `codex exec`，显式调用 Skill，未在任务里指定模式。单条发票舍入规则选中 FUNCTIONAL，桌面界面截图选中 UI/UX，共享日期过滤变更选中 REGRESSION，API 服务发布门禁选中 FULL AUDIT。
- API 审计将 UI/UX 标为不适用，区分关键用例 BLOCKED 和普通未执行项，并给出 INCONCLUSIVE。回归正确限定缺失基线时的结论。截图审查区分了静态视觉信息与需实际操作的键盘行为。
- 本阶段验证入口发现和场景路由。产品真实行为、独立自动触发和盲测发现能力分别在后续阶段验证。

## Phase 2 验收

- 九份专业参考均包含目标、范围、实施方法、检查维度、示例、常见缺陷、判定、证据要求及适用性说明。已核对入口链接和参考之间的链接。
- 在隔离项目中，Codex 读取功能测试参考后制定了筛选、重置和分页的可观察断言。读取 UI/UX 参考后区分了截图支持的可见判断和需运行界面才能判断的键盘任务。两次只执行参考读取与场景设计，均未声称产品测试通过。
- Windows 的 Codex 只读沙箱在该环境启动工具时报 provisioning service 不可用。参考读取复测在临时项目中使用本机已允许的完整文件访问，任务限定读文件。常规 Windows 沙箱下的同类执行仍待复验。

## Phase 3 验收

- 按 [测试工具推荐](3.测试工具推荐.md) 使用仓库中的 [工具能力矩阵](references/test-tooling.md) 作为入口，记录调用路径、前置条件、证据类型、边界及本机状态。
- 在隔离的 loopback 项目验证 Chrome headless 渲染及 PNG、curl HTTP 和 JSON、SQLite 只读查询，以及 node:test 的 TAP 结果。按矩阵中的命令复跑 [工具样例](examples/tool-smoke.mjs)，四项通过、零跳过。使用 Node.js 20.19.0、Chrome 159.0.8154.113、curl 8.23.0 和 SQLite 3.39.4。运行范围为本地测试夹具。
- 未配置可选工具时复测为 1 通过、3 跳过。配置不存在的 curl 路径时，TAP 报告 `ENOENT`，退出码为 1。隔离 Git 项目中的 Codex App Server 确认修改后的 Skill 仍可发现且已启用。
- Playwright Test 1.66.1 在 Chrome 运行了一个键盘用例。Agent CLI 0.1.27 经命名会话获得操作后快照，MCP 0.0.88 经 stdio 完成导航和快照验证。使用方法见 [浏览器操作流程](references/playwright-browser.md)。
- axe-core 4.14.1 执行了夹具 WCAG 2 A/AA 标签检查。Lighthouse 12.8.2 输出目标 URL 的 JSON 性能记录。Allure 2.46.1 渲染一条夹具用例。k6 2.4.0 用一个虚拟用户完成一次受控请求，断言和门槛通过。ZAP 2.17.1 安全模式仅被动处理一条普通 GET，请求已在夹具侧核对，报告可以读取。
- API 使用后端提供的环境、契约与夹具，优先使用项目原生测试或现有 HTTP 客户端。Postman 已移出工具和验收清单。见 [API 实例](examples/api-service.md)。本阶段 API 运行证据来自隔离夹具。
- 工具使用临时目录或现有运行时验证，未写入产品项目依赖或配置。以上结论只覆盖已实跑的工具能力。

## Phase 4 验收

- 项目评估、策略、用例、UI/UX 审查、缺陷和最终报告六份模板均已写入，入口路径和内部引用已核对。
- 在隔离的 Codex 会话中使用最终报告模板处理提供的夹具记录。报告保留一项通过、一项阻塞、一项未测试和对应证据路径，因关键写入流程缺少凭据而给出 INCONCLUSIVE。报告正确标明输入来自已有记录。

## Phase 5 验收

- 项目识别从项目清单、已有命令和可用入口开始。建立通用探测器会重复这些证据，且目前没有需要统一生产或维护的机器可读结果。
- 环境验证已有 [工具样例](examples/tool-smoke.mjs)，优先复用受测项目的原生工具与输出。报告可关联已有的 TAP、JSON 或报告目录。保留用户初建的三个占位文件，入口与验证流程不依赖它们。

## Phase 6 验收

- [评测项目](evaluation/test-project/requirements.md) 包含材料申领页面和 HTTP API。初始及修正版本校验覆盖全部 13 项预埋差异。
- 独立功能评测命中 7/7，且发现两项 P1。独立 UI/UX 评测命中 4/6，漏检主操作可发现性和视觉标题层级。回归正确比较重试及两个筛选行为，并将缺少环境的外部邮件用例记为 BLOCKED。
- 功能和 UI/UX 会话在 250 秒内保存了执行证据，没有完成最终报告。另开会话仅据保存证据完成报告，未提供预埋答案。详见 [实际评测报告](evaluation/evaluation-report.md)。

## Phase 7 安装交付

- [README](README.md) 提供原生 Skill、文件或附件、纯文本三种使用路径。均使用同一份 `SKILL.md`。安装目录保留原始相对路径，无需引入宿主专用脚本或产品依赖。
- 在 Windows 的干净 Git 项目中按 README 安装 0.1.0。Codex CLI 0.180.0-alpha.5 的 `skills/list` 发现并启用了项目级副本。显式调用进入 FUNCTIONAL，读取已安装的 API 参考和最终报告模板，对隔离夹具执行只读 GET，确认 HTTP 200、总计 6 条且第一页 2 条。
- 在另一空目录将 `SKILL.md` 全文随任务传入 Codex，未使用原生 Skill 调用或执行工具。针对缺少测试邮箱的回归任务，输出 REGRESSION、场景 BLOCKED 和结论 INCONCLUSIVE。
- 核查安装所需的 18 份非空文件和 30 个本地链接。用户级目录依据宿主文档提供，本次实测为项目级。Claude Code 2.1.90 因本机未登录未能完成纯文本复测。各宿主的原生发现和运行能力以实测范围为准。
- 0.1.0 按建设方案通过交付验收。运行评测范围为隔离夹具。UI/UX 盲测仍有两项漏检，250 秒内完成整份报告的能力也尚未得到验证。
