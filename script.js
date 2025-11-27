const timeDisplay = document.getElementById('time-display')
const startBtn = document.getElementById('Start')
const pauseBtn = document.getElementById('Pause')
const resetBtn = document.getElementById('Reset')
const alarm = document.getElementById('alarm')
const sessionCount = document.getElementById('session-completed')
const backgroundMusic = document.getElementById('background-music')
const toggleMusicBtn = document.getElementById('toggle-music')
const toggleColorBtn = document.getElementById('toggle-color')

const circle = document.querySelector('.progress-ring')
const radius = circle.r.baseVal.value
const circumference = 2 * Math.PI * radius
circle.style.strokeDasharray = `${circumference}`
circle.style.strokeDashoffset = 0

let studyDuration = 25 * 60
let breakDuration = 5 * 60
let timeRem = studyDuration
let isRunning = false
let timer
let isBreak = false
let isMusicPlaying = false

function updateDisplay() {
  const minutes = Math.floor(timeRem / 60)
  const sec = timeRem % 60
  timeDisplay.innerHTML = `${String(minutes).padStart(2, '0')}:${String(sec).padStart(2, '0')}`
}

function updateCircle() {
  const total = isBreak ? breakDuration : studyDuration
  const offset = circumference - (timeRem / total) * circumference
  circle.style.strokeDashoffset = offset
}

toggleMusicBtn.addEventListener('click', () => {
  if (isMusicPlaying) {
    backgroundMusic.pause()
  } else {
    backgroundMusic.play()
  }
  isMusicPlaying = !isMusicPlaying
})

toggleColorBtn.addEventListener('click', () => {
  document.body.classList.toggle('light')
})

function startTimer() {
  if (isRunning) return
  isRunning = true
  timer = setInterval(() => {
    timeRem--
    updateDisplay()
    updateCircle()
    if (timeRem <= 0) {
      clearInterval(timer)
      alarm.play()
      isRunning = false
      if (!isBreak) {
        sessionCount.textContent = parseInt(sessionCount.textContent) + 1
      }
      isBreak = !isBreak
      timeRem = isBreak ? breakDuration : studyDuration
      updateDisplay()
      updateCircle()
    }
  }, 1000)
}

function pauseTimer() {
  isRunning = false
  clearInterval(timer)
}

function resetTimer() {
  isRunning = false
  clearInterval(timer)
  isBreak = false
  timeRem = studyDuration
  updateDisplay()
  updateCircle()
}

startBtn.addEventListener('click', startTimer)
pauseBtn.addEventListener('click', pauseTimer)
resetBtn.addEventListener('click', resetTimer)

updateDisplay()
updateCircle()
