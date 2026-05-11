import './style.css'

const imagePath = (fileName) => `${import.meta.env.BASE_URL}images/${fileName}`

const sadDads = [
  {
    id: 'samjae',
    title: '내 딸 서영이',
    role: '이삼재',
    image: imagePath('my-daughter-seoyoung.png'),
    label: '짠한 아빠',
    description: '딸에게 외면당하면서도 가족을 위해 버티고 희생하는 대표적인 짠한 아빠입니다.',
  },
  {
    id: 'taesoo',
    title: '황금빛 내 인생',
    role: '서태수',
    image: imagePath('my-golden-life.png'),
    label: '짠한 아빠',
    description: '가족을 위해 버티다가 위암으로 세상을 떠나는 비극적 아버지입니다.',
  },
  {
    id: 'sangcheol',
    title: '화려한 날들',
    role: '이상철',
    image: imagePath('glorious-days.png'),
    label: '짠한 아빠',
    description: '아들을 살리기 위해 자신의 심장을 남기고 떠나는 강한 비극의 아버지입니다.',
  },
]

const notSadDads = [
  {
    id: 'sanghoon',
    title: '그대, 웃어요',
    role: '강상훈',
    image: imagePath('smile-you.png'),
    label: '짠한 아빠 아님',
    description: '아버지 역할이지만 비극적 결말이나 희생형 부성애가 중심인 캐릭터는 아닙니다.',
  },
  {
    id: 'kyungseok',
    title: '구해줘2',
    role: '최경석',
    image: imagePath('save-me-2.png'),
    label: '짠한 아빠 아님',
    description: '아빠가 아니라 악역이며, 최후도 비극적 부성애보다 악인의 결말에 가깝습니다.',
  },
  {
    id: 'yeomra',
    title: '천국보다 아름다운',
    role: '센터장 / 염라',
    image: imagePath('more-beautiful-than-heaven.png'),
    label: '짠한 아빠 아님',
    description: '아버지 캐릭터가 아니라 짠한 아빠 범주에 들어가지 않습니다.',
  },
  {
    id: 'seonggye',
    title: '육룡이 나르샤',
    role: '이성계',
    image: imagePath('six-flying-dragons.png'),
    label: '짠한 아빠 아님',
    description: '아버지이긴 하지만 역사극 속 권력자와 창업군주의 성격이 더 중심입니다.',
  },
  {
    id: 'youngdal',
    title: '한 번 다녀왔습니다',
    role: '송영달',
    image: imagePath('once-again.png'),
    label: '짠한 아빠 아님',
    description: '가족 서사의 감정선은 있지만 비극적 결말을 맞는 희생형 아빠는 아닙니다.',
  },
]

let currentRound = createRound()

render()

function createRound() {
  const answer = pickOne(sadDads)
  const wrong = pickOne(notSadDads)
  const choices = shuffle([
    { ...answer, isAnswer: true },
    { ...wrong, isAnswer: false },
  ])

  return {
    choices,
    selectedId: null,
    completedAt: null,
  }
}

function render() {
  const app = document.querySelector('#app')
  const hasAnswered = Boolean(currentRound.selectedId)
  const selectedChoice = currentRound.choices.find((choice) => choice.id === currentRound.selectedId)
  const isCorrect = selectedChoice?.isAnswer === true

  app.innerHTML = `
    <main class="game-shell">
      <section class="intro" aria-labelledby="game-title">
        <h1 id="game-title">둘 중 짠한 아빠는?</h1>
    
      </section>

      <section class="choice-area" aria-label="선택지">
        ${currentRound.choices.map((choice) => choiceCard(choice, hasAnswered)).join('')}
      </section>

      ${hasAnswered ? resultPanel(isCorrect, selectedChoice) : ''}
    </main>
  `

  if (!hasAnswered) {
    document.querySelectorAll('[data-choice-id]').forEach((button) => {
      button.addEventListener('click', () => selectChoice(button.dataset.choiceId))
    })
  }

  document.querySelectorAll('.poster img').forEach((image) => {
    const hideMissingImage = () => {
      image.hidden = true
    }

    image.addEventListener('error', hideMissingImage)

    if (image.complete && image.naturalWidth === 0) {
      hideMissingImage()
    }
  })
}

function choiceCard(choice, hasAnswered) {
  const revealedClass = hasAnswered ? 'is-revealed' : ''
  const answerClass = hasAnswered && choice.isAnswer ? 'is-answer' : ''
  const selectedClass = currentRound.selectedId === choice.id ? 'is-selected' : ''
  const resultClass = selectedClass && choice.isAnswer ? 'is-correct-choice' : selectedClass ? 'is-wrong-choice' : ''
  const resultText = selectedClass ? (choice.isAnswer ? '정답!' : '땡!') : ''
  const disabled = hasAnswered ? 'disabled' : ''

  return `
    <button class="choice-card ${revealedClass} ${answerClass} ${selectedClass} ${resultClass}" data-choice-id="${choice.id}" ${disabled}>
      <span class="poster">
        <img src="${choice.image}" alt="${choice.title} ${choice.role}" loading="lazy">
        <span class="poster-fallback" aria-hidden="true">${choice.title}</span>
        ${selectedClass ? `<span class="result-overlay">${resultText}</span>` : ''}
      </span>
    </button>
  `
}

function resultPanel(isCorrect, selectedChoice) {
  return `
    <section class="result ${isCorrect ? 'correct' : 'wrong'}" aria-live="polite">
      <div class="result-head">
        <p>${selectedChoice.title}의 ${selectedChoice.role}${subjectParticle(selectedChoice.role)} ${selectedChoice.label}로 분류됩니다.</p>
      </div>

      <div class="explain-list">
        ${currentRound.choices.map((choice) => `
          <article class="explain-item">
            <p class="explain-title">${choice.title} · ${choice.role}</p>
            <p>${choice.description}</p>
          </article>
        `).join('')}
      </div>
    </section>
  `
}

function selectChoice(choiceId) {
  currentRound = {
    ...currentRound,
    selectedId: choiceId,
    completedAt: new Date().toISOString(),
  }

  render()
}

function pickOne(items) {
  return items[Math.floor(Math.random() * items.length)]
}

function shuffle(items) {
  return [...items].sort(() => Math.random() - 0.5)
}

function subjectParticle(text) {
  const lastChar = text.trim().at(-1)
  const code = lastChar?.charCodeAt(0)

  if (!code || code < 0xac00 || code > 0xd7a3) {
    return '은'
  }

  return (code - 0xac00) % 28 === 0 ? '는' : '은'
}
