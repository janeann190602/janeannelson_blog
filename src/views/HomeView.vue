<script setup lang="ts">
import { resumeData } from "../data/resume";
import { useRouter } from "vue-router";

const router = useRouter();

const scrollToSection = (sectionId: string) => {
  const element = document.getElementById(sectionId);
  if (element) {
    element.scrollIntoView({ behavior: "smooth" });
  }
};

const getFirstSentence = (text: string) => {
  const match = text.match(/^[^.!?]+[.!?]/);
  return match ? match[0] : text;
};

const getProjectSlug = (projectName: string) => {
  return projectName.toLowerCase().replace(/\s+/g, "-");
};

const viewProject = (projectName: string) => {
  router.push(`/project/${getProjectSlug(projectName)}`);
};
</script>

<template>
  <div class="home-view">
    <header>
      <nav class="navbar">
        <a href="#about" class="logo" @click.prevent="scrollToSection('about')"
          >Jane Ann Elson</a
        >
        <div class="nav-links">
          <a href="#about" @click.prevent="scrollToSection('about')">About</a>
          <a href="#skills" @click.prevent="scrollToSection('skills')"
            >Skills</a
          >
          <a href="#projects" @click.prevent="scrollToSection('projects')"
            >Projects</a
          >
          <a href="#awards" @click.prevent="scrollToSection('awards')"
            >Awards</a
          >
        </div>
      </nav>
    </header>

    <main>
      <!-- About Section -->
      <section id="about" class="section">
        <div class="container">
          <div class="about-hero">
            <div class="profile-section">
              <div class="profile-image-wrapper">
                <img
                  src="/assets/profile.png"
                  alt="Jane Ann Elson - Frontend Engineer"
                  class="profile-image"
                />
                <div class="profile-glow"></div>
              </div>
            </div>

            <div class="about-text">
              <h1>{{ resumeData.personal.name }}</h1>
              <p class="title">Frontend Engineer</p>
              <div class="about-description">
                <p>{{ resumeData.snapshot.intro }}</p>
                <p>{{ resumeData.snapshot.middle }}</p>
                <p>{{ resumeData.snapshot.philosophy }}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- Skills Section -->
      <section id="skills" class="section">
        <div class="container">
          <h2 class="section-title">Core Skills & Technologies</h2>
          <div
            v-for="category in resumeData.skillCategories"
            :key="category.category"
            class="skill-category"
          >
            <h4 class="skill-category-title">{{ category.category }}</h4>
            <div class="skill-tags">
              <span
                v-for="skill in category.skills"
                :key="skill"
                class="skill-tag"
                >{{ skill }}</span
              >
            </div>
            <p class="skill-description">{{ category.description }}</p>
          </div>
        </div>
      </section>

      <!-- Projects Section -->
      <section id="projects" class="section">
        <div class="container">
          <h2 class="section-title">Projects</h2>

          <div class="projects-grid">
            <div
              v-for="project in resumeData.projects"
              :key="project.name"
              class="project-card"
            >
              <h3>{{ project.name }}</h3>
              <p class="period">{{ project.period }}</p>
              <p class="description">
                {{ getFirstSentence(project.description) }}
              </p>
              <button @click="viewProject(project.name)" class="read-more">
                Read more
              </button>
            </div>
          </div>
        </div>
      </section>

      <!-- Awards Section -->
      <section id="awards" class="section">
        <div class="container">
          <h2 class="section-title">Awards & Achievements</h2>
          <div
            v-for="award in resumeData.awards"
            :key="award.title"
            class="award-card"
          >
            <div class="award-year">{{ award.year }}</div>
            <div class="award-content">
              <h4>{{ award.title }}</h4>
              <p class="organization">{{ award.organization }}</p>
              <p class="description">{{ award.description }}</p>
            </div>
          </div>
        </div>
      </section>
    </main>

    <footer>
      <p>&copy; 2025 Jane Ann Elson. Built with Vue 3 & TypeScript.</p>
    </footer>
  </div>
</template>

<style scoped>
header {
  background: var(--color-card);
  backdrop-filter: blur(10px);
  border-bottom: 1px solid var(--color-border);
  box-shadow: 0 4px 20px rgba(59, 130, 246, 0.15);
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 100;
}

.navbar {
  max-width: 1200px;
  margin: 0 auto;
  padding: 1rem 2rem;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.logo {
  font-size: 1.3rem;
  font-weight: bold;
  color: var(--color-text);
  text-decoration: none;
  text-shadow: 0 0 20px var(--color-glow-cyan);
  cursor: pointer;
}

.nav-links {
  display: flex;
  gap: 2rem;
}

.nav-links a {
  color: var(--color-text-muted);
  text-decoration: none;
  font-weight: 500;
  transition: all 0.3s;
  cursor: pointer;
}

.nav-links a:hover {
  color: var(--color-primary-light);
  text-shadow: 0 0 10px var(--color-glow);
}

main {
  padding-top: 80px;
}

.section {
  min-height: 100vh;
  padding: 4rem 2rem;
  scroll-margin-top: 80px;
}

.container {
  max-width: 1200px;
  margin: 0 auto;
}

.section-title {
  font-size: 2.5rem;
  color: var(--color-text);
  margin-bottom: 3rem;
  text-shadow: 0 0 30px var(--color-glow);
  text-align: center;
}

.profile-section {
  flex: 0 0 auto;
}

.profile-image-wrapper {
  position: relative;
  width: 400px;
  height: 400px;
}

.profile-image {
  width: 100%;
  height: 100%;
  border-radius: 50%;
  object-fit: cover;
  object-position: center 20%;
  border: 6px solid var(--color-primary);
  box-shadow:
    0 0 40px var(--color-glow-cyan),
    0 8px 32px rgba(59, 130, 246, 0.3);
  position: relative;
  z-index: 2;
  transition: all 0.3s;
}

.profile-image:hover {
  transform: scale(1.05);
  box-shadow:
    0 0 60px var(--color-glow-cyan),
    0 12px 48px rgba(6, 182, 212, 0.5);
}

.profile-glow {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 440px;
  height: 440px;
  background: radial-gradient(
    circle,
    var(--color-glow-cyan) 0%,
    transparent 70%
  );
  border-radius: 50%;
  z-index: 1;
  animation: pulse 3s ease-in-out infinite;
}

@keyframes pulse {
  0%,
  100% {
    opacity: 0.5;
    transform: translate(-50%, -50%) scale(1);
  }
  50% {
    opacity: 0.8;
    transform: translate(-50%, -50%) scale(1.1);
  }
}

.about-hero {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 4rem;
  padding: 2rem 0;
  flex-wrap: wrap;
  margin-bottom: 3rem;
}

.about-text {
  flex: 1;
  min-width: 400px;
  text-align: left;
}

.about-text h1 {
  font-size: 4rem;
  margin-bottom: 0.5rem;
  color: var(--color-text);
  text-shadow: 0 0 30px var(--color-glow);
  background: linear-gradient(
    135deg,
    var(--color-text) 0%,
    var(--color-primary-light) 100%
  );
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.title {
  font-size: 1.5rem;
  color: var(--color-primary-light);
  margin-bottom: 0.5rem;
  text-shadow: 0 0 20px var(--color-glow-cyan);
}

.about-description {
  margin-top: 1.5rem;
}

.about-description p {
  font-size: 1.05rem;
  line-height: 1.7;
  color: var(--color-text-muted);
  margin-bottom: 1rem;
}

.about-description p:last-child {
  margin-bottom: 0;
}

.skill-category {
  margin-bottom: 2.5rem;
}

.skill-category-title {
  color: var(--color-primary-light);
  font-size: 1.1rem;
  margin-bottom: 0.8rem;
  font-weight: 600;
}

.skill-description {
  color: var(--color-text-dark);
  font-size: 0.95rem;
  margin-top: 0.8rem;
  font-style: italic;
}

.skill-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 0.8rem;
  margin-bottom: 2rem;
}

.skill-tag {
  background: linear-gradient(135deg, var(--color-primary), var(--color-cyan));
  color: white;
  padding: 0.5rem 1rem;
  border-radius: 20px;
  font-size: 0.9rem;
  box-shadow: 0 4px 15px rgba(59, 130, 246, 0.3);
  transition: all 0.3s;
}

.skill-tag:hover {
  transform: translateY(-2px);
  box-shadow: 0 6px 20px rgba(59, 130, 246, 0.5);
}

.award-card {
  background: var(--color-card);
  backdrop-filter: blur(10px);
  padding: 1.5rem;
  border-radius: 12px;
  border: 1px solid var(--color-border);
  box-shadow: 0 8px 32px rgba(59, 130, 246, 0.15);
  margin-bottom: 1.5rem;
  transition: all 0.3s;
  display: flex;
  gap: 1.5rem;
}

.award-card:hover {
  transform: translateX(8px);
  border-color: var(--color-cyan);
  box-shadow: 0 12px 48px rgba(6, 182, 212, 0.3);
}

.award-year {
  font-size: 1.5rem;
  font-weight: bold;
  color: var(--color-primary-light);
  min-width: 60px;
  text-shadow: 0 0 15px var(--color-glow);
}

.award-content h4 {
  color: var(--color-text);
  margin-bottom: 0.3rem;
  font-size: 1.1rem;
}

.organization {
  color: var(--color-primary-light);
  font-weight: 600;
  margin-bottom: 0.5rem;
}

.description {
  color: var(--color-text-muted);
  line-height: 1.6;
}

.projects-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 2rem;
}

.project-card {
  background: var(--color-card);
  backdrop-filter: blur(10px);
  padding: 1.5rem;
  border-radius: 12px;
  border: 1px solid var(--color-border);
  box-shadow: 0 8px 32px rgba(59, 130, 246, 0.15);
  transition: all 0.3s;
  position: relative;
  overflow: hidden;
}

.project-card::before {
  content: "";
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 3px;
  background: linear-gradient(90deg, var(--color-primary), var(--color-cyan));
  opacity: 0;
  transition: opacity 0.3s;
}

.project-card:hover {
  transform: translateY(-8px);
  box-shadow: 0 12px 48px rgba(59, 130, 246, 0.3);
  border-color: var(--color-primary);
}

.project-card:hover::before {
  opacity: 1;
  box-shadow: 0 0 20px var(--color-glow-cyan);
}

.project-card h3 {
  color: var(--color-primary-light);
  font-size: 1.3rem;
  margin-bottom: 0.5rem;
  text-shadow: 0 0 15px var(--color-glow);
}

.period {
  color: var(--color-text-muted);
  font-size: 0.9rem;
  margin-bottom: 1rem;
}

.read-more {
  background: linear-gradient(135deg, var(--color-primary), var(--color-cyan));
  color: white;
  border: none;
  padding: 0.6rem 1.5rem;
  border-radius: 8px;
  cursor: pointer;
  font-size: 1rem;
  font-weight: 500;
  transition: all 0.3s;
  box-shadow: 0 4px 15px rgba(59, 130, 246, 0.3);
  margin-top: 1rem;
}

.read-more:hover {
  transform: translateY(-2px);
  box-shadow: 0 6px 25px rgba(59, 130, 246, 0.5);
}

footer {
  background: var(--color-background-soft);
  border-top: 1px solid var(--color-border);
  color: var(--color-text-muted);
  text-align: center;
  padding: 2rem;
}

@media (max-width: 768px) {
  .about-text h1 {
    font-size: 2.5rem;
  }

  .about-text {
    min-width: 300px;
    text-align: center;
  }

  .section-title {
    font-size: 2rem;
  }

  .navbar {
    flex-direction: column;
    gap: 1rem;
  }

  .nav-links {
    gap: 1rem;
  }

  .about-hero {
    gap: 2rem;
    flex-direction: column;
  }

  .profile-image-wrapper {
    width: 260px;
    height: 260px;
  }

  .profile-glow {
    width: 300px;
    height: 300px;
  }

  .profile-image {
    border: 5px solid var(--color-primary);
  }
}
</style>
