document.addEventListener("DOMContentLoaded", function () {

  // ─── SCROLL PROGRESS BAR ───

  const scrollBar = document.querySelector(".scroll-progress")

  window.addEventListener("scroll", () => {
    if (scrollBar) {
      const scrollTop = document.documentElement.scrollTop
      const height = document.documentElement.scrollHeight - document.documentElement.clientHeight
      scrollBar.style.width = ((scrollTop / height) * 100) + "%"
    }
  })


  // ─── COUNTDOWN TIMER ───

  const target   = new Date("Apr 13, 2026 09:00:00").getTime()
  const countdown = document.querySelector(".countdown")
  const daysEl    = document.getElementById("days")
  const hoursEl   = document.getElementById("hours")
  const minutesEl = document.getElementById("minutes")
  const secondsEl = document.getElementById("seconds")

  const timer = setInterval(() => {
    const now  = new Date().getTime()
    const diff = target - now

    if (diff < 0) {
      if (countdown) countdown.innerHTML = "<p style='font-size:1.4rem;font-weight:700;color:#2E7D32'>Event is Live Now! 🎉</p>"
      clearInterval(timer)
      return
    }

    const d = Math.floor(diff / (1000 * 60 * 60 * 24))
    const h = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60))
    const m = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60))
    const s = Math.floor((diff % (1000 * 60)) / 1000)

    if (daysEl)    daysEl.innerText    = String(d).padStart(2, "0")
    if (hoursEl)   hoursEl.innerText   = String(h).padStart(2, "0")
    if (minutesEl) minutesEl.innerText = String(m).padStart(2, "0")
    if (secondsEl) secondsEl.innerText = String(s).padStart(2, "0")

  }, 1000)


  // ─── ALTERNATING TIMELINE ───

  const events = [
    { title: "Registration Open",    start: "2026-03-01", end: "2026-04-05" },
    { title: "Registration Closed",  start: "2026-04-06", end: "2026-04-12" },
    { title: "Hackathon Start",       start: "2026-04-13", end: "2026-04-13" },
    { title: "Mentoring",             start: "2026-04-14", end: "2026-04-14" },
    { title: "Final Presentation",    start: "2026-04-15", end: "2026-04-15" },
    { title: "Winners Announcement",  start: "2026-04-16", end: "2026-04-16" }
  ]

  const container    = document.getElementById("timeline-container")
  const progressFill = document.querySelector(".timeline-progress-fill")
  const now          = new Date()

  if (!container) {
    console.warn("XTARD: #timeline-container not found.")
    return
  }

  let liveIndex = -1
  let completedCount = 0

  events.forEach((event, index) => {
    const start = new Date(event.start)
    const end   = new Date(event.end)
    end.setHours(23, 59, 59, 999)

    let status = "upcoming"
    if (now >= start && now <= end) { status = "live";      liveIndex = index }
    if (now > end)                  { status = "completed"; completedCount++ }

    // Alternate: even index = left, odd index = right
    const side = index % 2 === 0 ? "" : "right"

    const div = document.createElement("div")
    div.className = `timeline-item ${side} ${status}`.trim()
    div.innerHTML = `
      <div class="timeline-dot"></div>
      <div class="timeline-card">
        <h3>${event.title}</h3>
        <p class="timeline-dates">${event.start} → ${event.end}</p>
      </div>
    `
    container.appendChild(div)
  })

  // Fill the progress line
  if (progressFill) {
    const total = events.length - 1
    let fillPercent = 0

    if (liveIndex >= 0) {
      fillPercent = (liveIndex / total) * 100
    } else if (completedCount === events.length) {
      fillPercent = 100
    } else if (completedCount > 0) {
      fillPercent = ((completedCount - 1) / total) * 100
    }

    // Small delay so CSS transition animates on load
    setTimeout(() => {
      progressFill.style.height = fillPercent + "%"
    }, 300)
  }

})