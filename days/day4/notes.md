---
aliases:
일시: 26년 10월 29일 09:00~18:00
장소: 청라 연수원 Openess Room
관련 링크: https://nylee-aws.netlify.app/hanabank-261015
---
# 1. 들어가며.유재경
#### 1. RAG
- 모델  ![[Pasted image 20261029092735.png]]
	- 생성형 모델: 자연어를 이해하고 무언가를 '생성'하는 모델
	- 임베딩 모델: 임배딩 해주는 모델
	- 리랭킹 모델: 리랭킹(순위 다시매김) 해주는 모델
#### 2. 에이전트 애플리케이션
![[Pasted image 20261029093029.png]]
- 내가 만드려는 것이 agent vs 일반 application인지 확인
- 만약 내가 만드려는 것이 agent라면 agentcore를 쓰게 되는 것
- 그리고 아래 도구를 포함함![[Pasted image 20261029093114.png]]
	- 메모리 사용여부도 한번 생각해볼 것
		- 예를 들어 - 메일의 자동응대: 메모리 없는 에이전트
	- 관측
		- 모델 개선 필요함 (재훈련과는 다른 개념)
		- AWS agentcore - optimization (모델 변경, 시스템프롬프트 변경,)
	- AgentCore + RAG = Agentic RAG

#### 3. AWS 인프라
- 인프라 거점![[Pasted image 20261029093943.png]]
	- S3: http까지만 지원됨 > https가 되려면 cloudfront 제공 필요
- 우리가 사용할 AWS![[Pasted image 20261029094006.png]]
- VPC (Virtual Private Cloud)![[Pasted image 20261029094241.png]]
- Serverless Architecture![[Pasted image 20261029094412.png]]
- 우리가 하는 모든 작업들은 사실 서버위에 올라가있는 것
- 다만 Server 관리가 매우 복잡, 어려움 > 이를 대신 AWS에서 수행 = serverless![[Pasted image 20261029094422.png]]
# 2. RAG
#### 1. RAG의 종류
![[Pasted image 20261029094658.png]]
- vector = 거리계산 가능, but 관계 해석 불가
- table 등 여러 자료를 RAG화 => multi-modal RAG 고려 필요
- Agentic RAG > 뒤에 vector를 붙일것인가, graph를 붙일것인가
#### 2. Vector RAG
- 청킹![[Pasted image 20261029095253.png]]
	- 일반적으로는 하지 않아도 됨
	- 다만 RAG성능이 떨어지면 청킹전략 점검 필요
- 파싱
	- 별도 논의하지 않음
- 임베딩
	- text ->  벡터로 만드는 작업 (수천차원의 좌표)![[Pasted image 20261029095421.png]]
	- 이것만 해주는 모델 = 임베딩 모델![[Pasted image 20261029095515.png]]
		- 텍스트 = 텍스트 임베딩 모델 (1,xxx 차원)
		- 멀티모달 = 멀티모달 임베딩 모델 (3,xxxx 차원 이상)
	- 거리와 각도를 통해 연관성을 판단
	- 임베딩 모델 바꾸는 것은 쉽지 않음
#### 3. Graph RAG
- Vector RAG와 Graph RAG의 차이![[Pasted image 20261029095830.png]]
- Graph RAG가 더 잘하는 것
	- 거래연결 점검: 한 건은 정상인데 계좌 사이를 이어보면 드러나는 흐름
	- 자금흐름 추적: 어디서 어디로 거쳐갔는지 중간 단계를 모두 세는 경로
	- 고객관계 파악: 가족, 법인, 보증으로 이어져 한 사람의 기록만으로는 안 보이는 범위
	- 규정 조항 참조: 한 조항이 다른 조항을 
- Graph RAG가 어려운 것 = 관계를 파악하는 것이 어려움
	- 관계를 잘 파악하면 > 정확도가 올라감
	- Knowledge graph 만드는 것이 쉽지 않음
	- 다만 이 분야가 domain knowledge를 필요로 하므로, 전문성이 필요한 영역
- 지식 그래프![[Pasted image 20261029100129.png]]
	- 엣지를 잘 그려주어야 knowledge graph의 정확도가 올라감
	- 기본 단위 = 트리플 (주어, 관계, 객체)
###### 온톨로지
- 온톨로지 구성요소![[Pasted image 20261029100703.png]]
	- RDB의 스키마 = GraphDB의 온톨로지
	- 제약조건 - ex. "나이" 속성은 "type: int"
- 온톨로지 설계절차![[Pasted image 20261029101211.png]]
- 요즘은 Knowledge graph를 만들고 agent에 붙여서 사용
  > Q. Knowledge graph vs. Graph DB의 차이?
###### 아키텍처
![[Pasted image 20261029101720.png]]
- 엔티티 추출 및 관계 설정이 제일 중요
- knowledge graph 만드는 것 쉽지 않음. 그러나 가장 중요
- 참고) AWS의 web Search: AWS에서 미리 구축해둔 knowledge graph를 사용하는 것
###### 한계
![[Pasted image 20261029101835.png]]
- 최신화에 대한 고민 필요

![[Pasted image 20261029102027.png]]
- neptune: 온톨로지 + 벡터
- opensearch: 벡터 검색만
- UIUX부 케이스![[Pasted image 20261029102300.png|540]]
#### 4. AWS의 RAG
- Bedrock KB > 최근 나온 managed SV: drive 바로 연결 가능 but custom X
- RAG Test 도 가능
- training-content KB
	- reranking이 뭐지?
	- metadata filetering: 거리를 좁혀주기 위해 (검색 대상을 한정)

