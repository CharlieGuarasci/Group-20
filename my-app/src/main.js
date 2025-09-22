import './style.css'

const nav = document.createElement('nav')

nav.innerHTML = `
    <a href="#">Home</a>
    <a href="#">Project</a>
    <a href="#">About</a>
`
document.body.insertBefore(nav, document.querySelector('#app'))


document.querySelector('#app').innerHTML = `
 
  <header>
    <h1>Team Gnutts</h1>
  </header>
  
  <main>
    <section class="about">
      <h2>Meet the Team</h2>
      <div class="team-grid">
        <div class="team-member">
          <img src="https://via.placeholder.com/150" alt="Member 1" />
          <h3>Liam Harper-McCabe</h3>
          <p>Presenter</p>
        </div>
        <div class="team-member">
          <img src="https://via.placeholder.com/150" alt="Member 2" />
          <h3>Aadam Lalani</h3>
          <p>Backend Developer</p>
        </div>
        <div class="team-member">
          <img src="https://via.placeholder.com/150" alt="Member 3" />
          <h3>Charlie Guarasci</h3>
          <p>Frontend Developer</p>
        </div>
        <div class="team-member">
          <img src="https://via.placeholder.com/150" alt="Member 4" />
          <h3>Anthony Grecu</h3>
          <p>UI/UX Designer</p>
        </div>
        <div class="team-member">
          <img src="https://via.placeholder.com/150" alt="Member 5" />
          <h3>Colin Ko</h3>
          <p>QA Engineer</p>
        </div>
        <div class="team-member">
          <img src="https://via.placeholder.com/150" alt="Member 6" />
          <h3>Alfred _____</h3>
          <p>Project Manager</p>
        </div>
      </div>
    </section>
  </main>

  <footer>
    <p>© 2025 Team Gnutts</p>
  </footer>
`


