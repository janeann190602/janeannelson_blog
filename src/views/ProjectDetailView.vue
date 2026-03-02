<script setup lang="ts">
import { computed } from "vue";
import { useRoute, useRouter } from "vue-router";
import { resumeData } from "../data/resume";

const route = useRoute();
const router = useRouter();

const projectName = computed(() => route.params.name as string);

const project = computed(() => {
  return resumeData.projects.find(
    (p) => p.name.toLowerCase().replace(/\s+/g, "-") === projectName.value,
  );
});

const goBack = () => {
  router.push("/");
};
</script>

<template>
  <div id="project-detail">
    <header>
      <nav class="navbar">
        <a @click="goBack" class="logo" style="cursor: pointer"
          >Jane Ann Elson</a
        >
        <div class="nav-links">
          <a @click="goBack" style="cursor: pointer">← Back to Portfolio</a>
        </div>
      </nav>
    </header>

    <main>
      <section class="section">
        <div class="container">
          <div v-if="project" class="project-detail-content">
            <h1 class="project-title">{{ project.name }}</h1>
            <p class="period">{{ project.period }}</p>
            <div class="project-description">
              <p>{{ project.description }}</p>
              <div
                v-if="project.details && project.details.length > 0"
                class="key-contributions"
              >
                <h3>Key Contributions:</h3>
                <ul>
                  <li v-for="(detail, index) in project.details" :key="index">
                    {{ detail }}
                  </li>
                </ul>
              </div>
            </div>
          </div>
          <div v-else class="not-found">
            <h2>Project not found</h2>
            <button @click="goBack" class="back-button">
              Return to Portfolio
            </button>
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
}

.nav-links a {
  color: var(--color-text-muted);
  text-decoration: none;
  font-weight: 500;
  transition: all 0.3s;
}

.nav-links a:hover {
  color: var(--color-primary-light);
  text-shadow: 0 0 10px var(--color-glow);
}

main {
  padding-top: 80px;
  min-height: calc(100vh - 160px);
}

.section {
  padding: 4rem 2rem;
}

.container {
  max-width: 900px;
  margin: 0 auto;
}

.project-detail-content {
  background: var(--color-card);
  backdrop-filter: blur(10px);
  padding: 3rem;
  border-radius: 12px;
  border: 1px solid var(--color-border);
  box-shadow: 0 8px 32px rgba(59, 130, 246, 0.15);
}

.project-title {
  font-size: 2.5rem;
  color: var(--color-text);
  margin-bottom: 0.5rem;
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

.period {
  color: var(--color-primary-light);
  font-size: 1.1rem;
  margin-bottom: 2rem;
  text-shadow: 0 0 15px var(--color-glow);
}

.project-description {
  color: var(--color-text-muted);
  line-height: 1.8;
  font-size: 1.05rem;
}

.project-description p {
  margin-bottom: 1.5rem;
}

.key-contributions {
  margin-top: 2rem;
}

.key-contributions h3 {
  color: var(--color-primary-light);
  font-size: 1.3rem;
  margin-bottom: 1rem;
  text-shadow: 0 0 15px var(--color-glow);
}

.key-contributions ul {
  list-style: none;
  padding: 0;
}

.key-contributions li {
  padding-left: 1.5rem;
  margin-bottom: 1rem;
  position: relative;
  line-height: 1.8;
  color: var(--color-text-muted);
}

.key-contributions li::before {
  content: "▹";
  position: absolute;
  left: 0;
  color: var(--color-cyan);
  font-size: 1.2rem;
  text-shadow: 0 0 10px var(--color-glow-cyan);
}

.not-found {
  text-align: center;
  padding: 4rem 2rem;
}

.not-found h2 {
  color: var(--color-text);
  margin-bottom: 2rem;
}

.back-button {
  background: linear-gradient(135deg, var(--color-primary), var(--color-cyan));
  color: white;
  border: none;
  padding: 0.8rem 2rem;
  border-radius: 8px;
  cursor: pointer;
  font-size: 1rem;
  font-weight: 500;
  transition: all 0.3s;
  box-shadow: 0 4px 15px rgba(59, 130, 246, 0.3);
}

.back-button:hover {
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
  .project-title {
    font-size: 2rem;
  }

  .project-detail-content {
    padding: 2rem;
  }

  .navbar {
    flex-direction: column;
    gap: 1rem;
  }
}
</style>
