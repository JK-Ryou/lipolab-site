---
aliases:
일시: 26년 11월 5일 09:00~17:30
장소: 센터필드 EAST 18층
아젠다:
관련 링크: https://d3rtyw2aagojvf.cloudfront.net/bankai/?code=1013Workshop URLhttps://catalog.us-east-1.prod.workshops.aws/join?access-code=caef-0ce77f-43
참고: webpage올릴 때 보안 등의 이슈 > edge network 사용 필요 = cloudfront
---
# 1. Insight
- webpage올릴 때 보안 등의 이슈 > edge network 사용 필요 = cloudfront
- agent = sw를 만드는 것
- agent는 llm이 못하는 것들을 tool = sw을 사용해서 해결함
- 어떤 도구를 어떻게 사용할지 결정하는 것 = agent
- 도구가 없는 에이전트는 흰 방안에 갇힌 천재와 같은 느낌.
- 판단의 근거가 없어 아무것도 정확하게 대답할 수 없음

## 2. agent의 주요 요소: LLM(=판단의 주체), memory, tools, guardrails(policy)
- mcp -> protocol
	- mhs(module hardware system)-> antrophic을 hw에 연결
- 보안 -> AI 통제가 중요
- agentcore = policy service => 도구를 통제
	- **agentcore의 통제와 guardrails, harness의 차이?**
	- 내보내면 안되는 내용, 응답을 통제
- agent policy = agent의 행동을 통제
	- agent의 행동에 대한 통제 > system prompt에 넣을 수는 있는데 믿을 수 없음
	- system prompt를 악용한 공격이 너무 많음
	- 때문에 정책을 모델이 판단하는것이 아니라, 모델 밖에서 판단
- Agentcore의 동작 환경![[Pasted image 20261105103912.png]]
	- 직접 만드는 것이 편하다 = runtime
	- 다 만들어져 있는 것이 편하다 = harness

# 3. AgentCore![[Pasted image 20261105104548.png]]
	- Memory > 
	- Runtime > Gateways 필요
	- Guardrails, policy > 말, 행동에 대한 통제
	- Agentcore에 대한 평가 = evaluation
	- 용어를 알고 있어야 잘 시킬 수 있음.

