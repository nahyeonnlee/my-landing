const content = {
  brand: {
    name: '컨디션예보',
    tagline: '내일을 가볍게 준비하는 방법',
  },
  navigation: [
    { label: '공감하기', href: '#concern' },
    { label: '이용 방법', href: '#solution' },
    { label: '자주 묻는 질문', href: '#faq' },
    { label: '미리보기', href: '#preview' },
    { label: '대기자 등록', href: '#waitlist' },
  ],
  navigationLabel: '페이지 섹션',
  hero: {
    eyebrow: '오늘과 내일을 위한 컨디션 날씨',
    title: '내일 컨디션, 날씨처럼 미리 확인해요',
    description:
      '스마트워치에 쌓인 수면·심박·걸음 수를 바탕으로 오늘의 컨디션과 내일의 예보를 확인해 보세요.',
    primaryAction: '대기자 등록하기',
    secondaryAction: '서비스 미리보기',
    forecastLabel: '오늘의 컨디션',
    forecast: '맑음',
    forecastDescription: '나를 위한 하루의 날씨',
    tomorrowLabel: '내일의 예보',
    tomorrow: '구름 조금',
    tomorrowDescription: '내일도 미리 살펴봐요',
    conditions: [
      { label: '수면', value: '충분히 쉬었어요', icon: '☾' },
      { label: '심박', value: '평소와 비슷해요', icon: '♡' },
      { label: '활동', value: '가볍게 움직였어요', icon: '↗' },
    ],
  },
  concern: {
    id: 'concern',
    eyebrow: '익숙한 고민',
    title: '기록은 쌓이는데, 오늘 하루는 어떻게 보내야 할까요?',
    description:
      '수면·심박·걸음 수를 확인해도 오늘 무리해도 될지, 내일은 어떨지 알기 어려울 때가 있어요.',
    cards: [
      { title: '수면 기록', description: '매일 쌓이는 수면 데이터', icon: '☾' },
      { title: '심박 기록', description: '계속 기록되는 심박 데이터', icon: '♡' },
      { title: '걸음 수', description: '하루 동안 쌓이는 활동 기록', icon: '↗' },
    ],
  },
  solution: {
    id: 'solution',
    eyebrow: '컨디션예보가 돕는 방법',
    title: '복잡한 기록을 오늘의 컨디션으로',
    description:
      '컨디션예보는 스마트워치 기록을 날씨처럼 가볍게 살펴볼 수 있도록 정리해요.',
    cards: [
      {
        title: '오늘의 컨디션',
        description: '오늘 상태를 한눈에 요약',
        icon: '☀',
      },
      {
        title: '내일의 컨디션 예보',
        description: '내일의 컨디션을 미리 확인',
        icon: '☁',
      },
      {
        title: '매일 확인하는 습관',
        description: '기록을 일상 속에서 꾸준히 살펴보기',
        icon: '↻',
      },
    ],
  },
  faq: {
    id: 'faq',
    eyebrow: '자주 묻는 질문',
    title: '궁금한 점을 확인해 보세요',
    items: [
      {
        question: '컨디션예보는 어떤 서비스인가요?',
        answer:
          '스마트워치 기록을 바탕으로 오늘의 컨디션과 내일의 예보를 날씨처럼 쉽게 살펴볼 수 있도록 정리해 주는 서비스예요.',
      },
      {
        question: '어떤 기록을 바탕으로 컨디션을 확인하나요?',
        answer:
          '수면·심박·걸음 수처럼 스마트워치에 쌓이는 기록을 바탕으로 컨디션을 살펴볼 수 있도록 준비하고 있어요.',
      },
      {
        question: '화면 미리보기는 실제 서비스 화면인가요?',
        answer:
          '미리보기는 서비스 경험을 설명하기 위한 시안이에요. 실제 서비스 화면과 내용은 달라질 수 있어요.',
      },
    ],
  },
  preview: {
    id: 'preview',
    eyebrow: '서비스 미리보기',
    title: '내 컨디션을 날씨처럼 살펴보세요',
    description:
      '오늘의 컨디션과 내일의 예보를 확인하는 화면을 미리 만나보세요.',
    todayTitle: '오늘의 컨디션',
    todayDescription: '오늘의 컨디션을 날씨처럼 보여주는 화면',
    tomorrowTitle: '내일의 예보',
    tomorrowDescription: '내일의 컨디션을 미리 살펴보는 화면',
    sampleLabel: '화면 예시',
    todayForecast: '맑음',
    todaySummary: '가벼운 하루를 보내기 좋아요',
    tomorrowForecast: '구름 조금',
    tomorrowSummary: '내일도 내 리듬을 살펴봐요',
    disclaimer: '화면 예시는 서비스 경험을 설명하기 위한 시안입니다.',
  },
  waitlist: {
    id: 'waitlist',
    eyebrow: '오픈 소식 먼저 받기',
    title: '컨디션예보 소식을 먼저 받아보세요',
    description: '등록한 이메일은 이 브라우저에만 저장됩니다.',
    emailLabel: '이메일 주소',
    emailPlaceholder: '이메일 주소를 입력해 주세요',
    submitLabel: '등록하기',
    error: '올바른 이메일 주소를 입력해 주세요.',
    done: '이 브라우저에 대기자로 등록했어요.',
    duplicate: '이미 등록된 이메일 주소예요.',
    storageError:
      '이 브라우저에서 등록 정보를 읽거나 저장하지 못했어요. 브라우저 저장 공간을 확인해 주세요.',
    countLabel: '이 브라우저에서 등록된 대기자:',
    countUnit: '명',
  },
  footer: {
    copyright: '컨디션예보',
    closing: '오늘의 나를 살피고, 내일을 가볍게 준비해요.',
  },
}

export default content
