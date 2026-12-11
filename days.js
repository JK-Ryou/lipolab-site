/*
  리포랩 3기 — 날짜별 콘텐츠 목록
  새로운 Day를 추가하려면:
  1) days/dayN/ 폴더를 만들고 summary.html, workbook.html 을 넣습니다.
  2) 아래 days 배열에 항목을 한 개 추가합니다. (date는 YYMMDD 형식)
*/
window.LIPOLAB_SITE = {
  title: "리포랩 3기",
  subtitle: "교육 요약 · 워크북",
  days: [
    {
      n: 1,
      date: "261015",
      title: "Agentic AI · AWS · Claude Code 실습",
      pages: [
        { key: "summary",  label: "요약본", file: "days/day1/summary.html" },
        { key: "workbook", label: "워크북", file: "days/day1/workbook.html" }
      ]
    },
    {
      n: 2,
      date: "261016",
      title: "MCP 연결과 구축 · DB & SQL · API",
      pages: [
        { key: "summary",  label: "요약본", file: "days/day2/summary.html" },
        { key: "workbook", label: "워크북", file: "days/day2/workbook.html" }
      ]
    },
    {
      n: 3,
      date: "261022",
      title: "에이전트 구성 · 온톨로지",
      pages: [
        { key: "summary",  label: "요약본", file: "days/day3/summary.html" },
        { key: "workbook", label: "워크북", file: "days/day3/workbook.html" }
      ]
    },
    {
      n: 4,
      date: "261029",
      title: "벡터 RAG · GraphRAG · AWS Knowledge Bases",
      pages: [
        { key: "summary",  label: "요약본", file: "days/day4/summary.html" },
        { key: "workbook", label: "워크북", file: "days/day4/workbook.html" }
      ]
    },
    {
      n: 5,
      date: "261105",
      title: "에이전트 통제 · AgentCore",
      pages: [
        { key: "summary",  label: "요약본", file: "days/day5/summary.html" },
        { key: "workbook", label: "워크북", file: "days/day5/workbook.html" }
      ]
    },
    {
      id: "lessons",
      label: "프로젝트 정리",
      noNotes: true,
      title: "재경의 레슨런 · 목표별 실습 트랙",
      pages: [
        { key: "intro",  label: "재경의 레슨런", file: "days/lessons/intro.html" },
        { key: "track1", label: "트랙 1. 지식체계 구축하기", file: "days/lessons/track1.html" },
        { key: "track2", label: "트랙 2. 검색 품질 검증하기", file: "days/lessons/track2.html" },
        { key: "track3", label: "트랙 3. 배포·운영하기", file: "days/lessons/track3.html" },
        { key: "track4", label: "트랙 4. 에이전트 만들기", file: "days/lessons/track4.html" },
        { key: "todo",   label: "더 공부할 것", file: "days/lessons/todo.html" }
      ]
    }
    /* 예시 — Day 3를 추가할 때 위 항목 뒤에 쉼표를 붙이고 아래를 채웁니다.
    ,{
      n: 2,
      date: "261016",
      title: "주제",
      pages: [
        { key: "summary",  label: "요약본", file: "days/day2/summary.html" },
        { key: "workbook", label: "워크북", file: "days/day2/workbook.html" }
      ]
    }
    */
  ]
};
