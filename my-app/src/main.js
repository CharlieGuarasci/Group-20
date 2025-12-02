import './style.css'

const nav = document.createElement('nav')

nav.innerHTML = `
    <a href="/" id="home-link">Home</a>
    <a href="/project" id="project-link">Project</a>
`
document.body.insertBefore(nav, document.querySelector('#app'))

const app = document.querySelector('#app')

// Function to load the home page content
function loadHomePage() {
  app.innerHTML = `
    <header>
      <h1>Team GNUtts</h1>
    </header>
    <main>
      <section class="about">
        <div class="team-grid">
          <div class="team-member">
            <img src="/liam-headshot.png" alt="Member 1" />
            <div class="member-info">
              <h3>Liam Harper-McCabe</h3>
              <p>Presenter</p>
            </div>
          </div>
          <div class="team-member">
            <img src="/aadam-headshot.JPG" alt="Member 2" />
            <div class="member-info">
              <h3>Aadam Lalani</h3>
              <p>Team Lead & Full Stack Developer</p>
            </div>
          </div>
          <div class="team-member">
            <img src="/charlie-headshot.jpeg" alt="Member 3" />
            <div class="member-info">
              <h3>Charlie Guarasci</h3>
              <p>Full Stack Developer</p>
            </div>
          </div>
          <div class="team-member">
            <img src="/anthony-headshot.jpeg" alt="Member 4" />
            <div class="member-info">
              <h3>Anthony Grecu</h3>
              <p>UI/UX Designer</p>
            </div>
          </div>
          <div class="team-member">
            <img src="/colin-headshot.png" alt="Member 5" />
            <div class="member-info">
              <h3>Colin Ko</h3>
              <p>Backend Developer</p>
            </div>
          </div>
          <div class="team-member">
            <img src="/alfred-headshot.png" alt="Member 5" />
            <div class="member-info">
              <h3>Alfred Huang</h3>
              <p>Project Manager</p>
            </div>
          </div>
        </div>
      </section>
    </main>
  `
}

// Function to load the project page content
function loadProjectPage() {
  app.innerHTML = `
  <header>
    <h1>Project Overview</h1>
  </header>
  <main>
    <section class="project">
      <h2>A1</h2>
      <div class="project-items">
        <div class="project-item">
          <p>Report</p>
          <a href="/pdfs/a1-report.pdf" target="_blank">
            <img src="a1-report-img.png" />
          </a>
        </div>
        <div class="project-item">
          <p>Presentation</p>
          <a href="/pdfs/a1-slides.pdf" target="_blank">
            <img src="a1-slides-img.png" />
          </a>
        </div>
      </div>
    </section>
    <br>
      <h2>A2</h2>
        <div class="project-items">
          <div class="project-item">
            <p>Report</p>
            <a href="/pdfs/a2-report.pdf" target="_blank">
              <img src="a2-report-img.png" />
            </a>
          </div>
          <div class="project-item">
            <p>Presentation</p>
            <a href="/pdfs/a2-slides.pdf" target="_blank">
              <img src="a2-slides-img.png" />
            </a>
          </div>
        </div>
    <br>
      <h2>A3</h2>
        <div class="project-items">
          <div class="project-item">
            <p>Report</p>
            <a href="/pdfs/a3-report.pdf" target="_blank">
              <img src="a3-report-img.png" />
            </a>
          </div>
          <div class="project-item">
            <p>Presentation</p>
            <a href="/pdfs/a3-slides.pdf" target="_blank">
              <img src="a3-slides-img.png" />
            </a>
          </div>
        </div>
  </main>
`
}
// Add event listeners to navigation links
document.getElementById('home-link').addEventListener('click', (e) => {
  e.preventDefault()
  loadHomePage()
})

document.getElementById('project-link').addEventListener('click', (e) => {
  e.preventDefault()
  loadProjectPage()
})

// Load the home page by default
loadHomePage()


