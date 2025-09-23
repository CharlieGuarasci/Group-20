import './style.css'

const nav = document.createElement('nav')

nav.innerHTML = `
    <a href="">Home</a>
    <a href="/project">Project</a>
    <a href="/about">About</a>
`
document.body.insertBefore(nav, document.querySelector('#app'))


document.querySelector('#app').innerHTML = `
 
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
            <p>QA Engineer</p>
          </div>
        </div>
        <div class="team-member">
          <img src="/alfred-headshot.png" alt="Member 6" />
          <div class="member-info">
            <h3>Alfred Huang</h3>
            <p>Project Manager</p>
          </div>
        </div>
      </div>
    </section>
  </main>

  <footer>
    <p>© 2025 Team GNUtts</p>
  </footer>
`


