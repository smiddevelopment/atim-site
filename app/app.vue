<template>
  <div id="app" :class="{ dark: isDark }">
    <!-- Header -->
    <header class="header">
      <div class="container">
        <div class="header-content">
          <div class="logo">
            <span class="logo-text">АТИМ</span>
          </div>

          <nav class="nav" :class="{ 'nav-open': mobileMenuOpen }">
            <a href="#services" class="nav-link" @click="closeMobileMenu">Услуги</a>
            <a href="#products" class="nav-link" @click="closeMobileMenu">Продукты</a>
            <a href="#projects" class="nav-link" @click="closeMobileMenu">Проекты</a>
            <a href="#about" class="nav-link" @click="closeMobileMenu">О компании</a>
            <a href="#team" class="nav-link" @click="closeMobileMenu">Команда</a>
            <a href="#certificates" class="nav-link" @click="closeMobileMenu">Сертификаты</a>
            <a href="#contacts" class="nav-link" @click="closeMobileMenu">Контакты</a>
          </nav>

          <div class="header-actions">
            <button class="theme-toggle" aria-label="Переключить тему" @click="toggleTheme">
              <svg v-if="isDark" width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <circle cx="12" cy="12" r="5" stroke="currentColor" stroke-width="2"/>
                <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
              </svg>
              <svg v-else width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
              </svg>
            </button>

            <button class="mobile-menu-btn" aria-label="Меню" @click="toggleMobileMenu">
              <span class="burger-line" :class="{ 'burger-line-active': mobileMenuOpen }"></span>
              <span class="burger-line" :class="{ 'burger-line-active': mobileMenuOpen }"></span>
              <span class="burger-line" :class="{ 'burger-line-active': mobileMenuOpen }"></span>
            </button>
          </div>
        </div>
      </div>
    </header>

    <main>
      <!-- Hero Section -->
      <section class="hero">
        <div class="container">
          <div class="hero-content">
            <div class="hero-text">
              <p class="hero-subtitle">ЦИФРОВЫЕ РЕШЕНИЯ ДЛЯ ПРОЕКТИРОВАНИЯ, СТРОИТЕЛЬСТВА И ПРОИЗВОДСТВА</p>
              <h1 class="hero-title">Ускоряем бизнес и экономим ресурсы за счет разработки инженерного и корпоративного ПО под ключ</h1>
              <div class="hero-buttons">
                <a href="#contacts" class="btn btn-white">Рассчитать проект</a>
                <a href="#services" class="btn btn-primary">Узнать больше</a>
              </div>
            </div>
            <div class="hero-image">
              <div class="image-placeholder"></div>
            </div>
          </div>
        </div>
      </section>

      <!-- Services Section -->
      <section id="services" class="services">
        <div class="container">
          <h2 class="section-title">ЧТО МЫ ДЕЛАЕМ</h2>
          <div class="services-grid">
            <div v-for="service in services" :key="service.id" class="service-card">
              <h3 class="service-title">{{ service.title }}</h3>
              <p class="service-description">{{ service.description }}</p>
            </div>
          </div>
        </div>
      </section>

      <!-- Products Section -->
      <section id="products" class="products">
        <div class="container">
          <h2 class="section-title">ПРОДУКТЫ АТИМ</h2>
          <div class="products-grid">
            <div v-for="product in products" :key="product.id" class="product-card">
              <div class="product-icon">
                <svg width="40" height="40" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                </svg>
              </div>
              <h3 class="product-title">{{ product.title }}</h3>
              <p class="product-description">{{ product.description }}</p>
            </div>
          </div>
        </div>
      </section>

      <!-- Projects Section -->
      <section id="projects" class="projects">
        <div class="container">
          <h2 class="section-title">НАШИ ПРОЕКТЫ</h2>

          <div class="filters">
            <button
              v-for="category in categories"
              :key="category.id"
              :class="['filter-btn', { 'filter-btn-active': activeCategory === category.id }]"
              @click="activeCategory = category.id"
            >
              {{ category.name }}
            </button>
          </div>

          <div class="projects-grid">
            <div
              v-for="project in filteredProjects"
              :key="project.id"
              class="project-card"
            >
              <div class="project-image">
                <div class="project-image-placeholder"></div>
              </div>
              <div class="project-content">
                <h3 class="project-title">{{ project.title }}</h3>
                <p class="project-subtitle">{{ project.subtitle }}</p>
                <div class="project-details">
                  <div v-if="project.task" class="detail-block">
                    <h4 class="detail-title">Задача:</h4>
                    <p class="detail-text">{{ project.task }}</p>
                  </div>
                  <div v-if="project.implementation" class="detail-block">
                    <h4 class="detail-title">Реализация:</h4>
                    <p class="detail-text">{{ project.implementation }}</p>
                  </div>
                  <div v-if="project.duration" class="detail-block">
                    <h4 class="detail-title">Срок:</h4>
                    <p class="detail-text">{{ project.duration }}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- About Section -->
      <section id="about" class="about">
        <div class="container">
          <h2 class="section-title">О КОМПАНИИ</h2>
          <div class="about-content">
            <div class="about-text">
              <p class="about-paragraph">
                АТИМ — компания, специализирующаяся на разработке инженерного и корпоративного программного обеспечения.
              </p>
              <p class="about-paragraph">
                Мы создаем цифровые решения для проектирования, строительства и производства, помогая бизнесу ускорять процессы и экономить ресурсы.
              </p>
              <p class="about-paragraph">
                Наша команда имеет доказанную экспертизу в разработке плагинов для BIM и CAD систем, создании конвертеров данных, разработке корпоративных решений и интеграции IT-систем.
              </p>
            </div>
            <div class="about-stats">
              <div class="stat-card">
                <div class="stat-number">17+</div>
                <div class="stat-label">Уникальных проектов</div>
              </div>
              <div class="stat-card">
                <div class="stat-number">6+</div>
                <div class="stat-label">Собственных продуктов</div>
              </div>
              <div class="stat-card">
                <div class="stat-number">10+</div>
                <div class="stat-label">CAD/BIM систем</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- Team Section -->
      <section id="team" class="team">
        <div class="container">
          <h2 class="section-title">КОМАНДА</h2>
          <p class="team-subtitle">Эксперты с многолетним опытом в цифровой трансформации промышленности</p>
          <div class="team-grid">
            <div v-for="member in teamMembers" :key="member.id" class="team-card">
              <div class="team-photo">
                <img v-if="member.photo" :src="member.photo" :alt="member.name" class="team-photo-img">
                <div v-else class="team-photo-placeholder">
                  <svg width="48" height="48" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                    <circle cx="12" cy="7" r="4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                  </svg>
                </div>
              </div>
              <div class="team-info">
                <h3 class="team-name">{{ member.name }}</h3>
                <span class="team-role">{{ member.role }}</span>
                <p class="team-description">{{ member.description }}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- Certificates Section -->
      <section id="certificates" class="certificates">
        <div class="container">
          <h2 class="section-title">СЕРТИФИКАТЫ</h2>
          <div class="certificates-grid">
            <div
              v-for="cert in certificates"
              :key="cert.id"
              class="certificate-card"
              @click="openCertificateModal(cert)"
            >
              <img :src="cert.image" :alt="cert.title" class="certificate-image">
            </div>
          </div>
        </div>

        <!-- Certificate Modal -->
        <Teleport to="body">
          <div v-if="certificateModalOpen" class="modal-overlay" @click.self="closeCertificateModal">
            <div class="modal-content">
              <button class="modal-close" aria-label="Закрыть" @click="closeCertificateModal">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M18 6L6 18M6 6l12 12" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                </svg>
              </button>
              <img v-if="selectedCertificate" :src="selectedCertificate.image" :alt="selectedCertificate.title" class="modal-image">
            </div>
          </div>
        </Teleport>
      </section>

      <!-- Contacts Section -->
      <section id="contacts" class="contacts">
        <div class="container">
          <h2 class="section-title">КОНТАКТЫ</h2>
          <div class="contacts-content">
            <div class="contact-info">
              <!-- Яндекс карта -->
              <div class="map-container">
                <iframe
                  src="https://yandex.ru/map-widget/v1/?ll=37.648739,55.760883&z=16&l=map&pt=37.648739,55.760883,pm2rdm"
                  width="100%"
                  height="100%"
                  frameborder="0"
                  allowfullscreen
                  style="position:relative;"
                ></iframe>
              </div>

              <!-- Телефон и QR код -->
              <div class="phone-qr-container">
                <div class="phone-info">
                  <div class="contact-icon">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" fill="currentColor"/>
                    </svg>
                  </div>
                  <div class="contact-details">
                    <div class="contact-label">Свяжитесь с нами</div>
                    <a href="tel:+74991103969" class="contact-value">+7 499 110 39 69</a>
                  </div>
                </div>
                <div class="qr-code">
                  <img src="https://api.qrserver.com/v1/create-qr-code/?size=120x120&data=tel:+74991103969" alt="QR код телефона">
                </div>
              </div>
            </div>

            <div class="contact-form-wrapper">
              <form class="contact-form" @submit.prevent="handleSubmit">
                <div class="form-group">
                  <label for="name" class="form-label">Имя *</label>
                  <input
                    id="name"
                    v-model="formData.name"
                    type="text"
                    class="form-input"
                    required
                  >
                </div>

                <div class="form-group">
                  <label for="email" class="form-label">Email *</label>
                  <input
                    id="email"
                    v-model="formData.email"
                    type="email"
                    class="form-input"
                    required
                  >
                </div>

                <div class="form-group">
                  <label for="phone" class="form-label">Телефон</label>
                  <input
                    id="phone"
                    v-model="formData.phone"
                    type="tel"
                    class="form-input"
                  >
                </div>

                <div class="form-group">
                  <label for="message" class="form-label">Сообщение *</label>
                  <textarea
                    id="message"
                    v-model="formData.message"
                    class="form-textarea"
                    rows="5"
                    required
                  ></textarea>
                </div>

                <div v-if="submitMessage" class="submit-success">
                  {{ submitMessage }}
                </div>
                <div v-if="submitError" class="submit-error">
                  {{ submitError }}
                </div>

                <button type="submit" class="form-submit" :disabled="isSubmitting">
                  {{ isSubmitting ? 'Отправка...' : 'Отправить заявку' }}
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </main>

    <!-- Footer -->
    <footer class="footer">
      <div class="container">
        <div class="footer-content">
          <div class="footer-logo">АТИМ</div>
          <div class="footer-text">Разработка инженерного и корпоративного ПО для промышленности России</div>
          <div class="footer-copyright">&copy; {{ new Date().getFullYear() }} АТИМ. Все права защищены.</div>
        </div>
      </div>
    </footer>
  </div>
</template>

<script setup lang="ts">
// Theme
const isDark = ref(false);

const toggleTheme = () => {
  isDark.value = !isDark.value;
  if (typeof window !== 'undefined') {
    localStorage.setItem('theme', isDark.value ? 'dark' : 'light');
  }
};

// Initialize theme from localStorage
onMounted(() => {
  if (typeof window !== 'undefined') {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
      isDark.value = true;
    } else if (!savedTheme && window.matchMedia('(prefers-color-scheme: dark)').matches) {
      isDark.value = true;
    }
  }
});

// Mobile menu
const mobileMenuOpen = ref(false);

const toggleMobileMenu = () => {
  mobileMenuOpen.value = !mobileMenuOpen.value;
};

const closeMobileMenu = () => {
  mobileMenuOpen.value = false;
};

// Services data
const services = [
  {
    id: 1,
    title: 'Разработка плагинов BIM и CAD систем',
    description: 'Autodesk: Revit, AutoCAD, Navisworks, nanoCAD, ModelStudio, Renga, SOFiSTiK'
  },
  {
    id: 2,
    title: 'Конвертеры',
    description: 'Bentley Microstation, Siemens NX, Autodesk FE, SmartPlant, Tekla Structures, Rhino, Grasshopper, Autodesk Navisworks, Autodesk Revit, Aveva, MicroFe ING+'
  },
  {
    id: 3,
    title: 'Разработка корпоративного ПО',
    description: 'Создаем под ключ уникальное ПО, интегрируем инструменты в единую систему'
  },
  {
    id: 4,
    title: 'Создание единой экосистемы управления бизнесом',
    description: 'Кросс-интеграция в единый продукт для управления вашего бизнеса'
  },
  {
    id: 5,
    title: 'Заказная разработка',
    description: 'У вас уникальная задача? Мы сделали с нуля под ключ уже 17 инфраструктурных запросов'
  }
];

// Products data
const products = [
  {
    id: 1,
    title: 'ТИМ.ШТАМП',
    description: 'Плагин автоматизации заполнения основных надписей проектной документации для 2D CAD систем'
  },
  {
    id: 2,
    title: 'ТИМ.ХАБ',
    description: 'Производственный комплекс для централизованного управления инженерными данными на базе онтологической информационной модели'
  },
  {
    id: 3,
    title: 'ТИМ.ОБЛАКА',
    description: 'WEB решения для автоматизации подготовки и выпуска проектной документации из комплексной информационной модели'
  },
  {
    id: 4,
    title: 'AT3D',
    description: 'Графическое WEB ядро для сборки комплексной цифровой информационной модели, поиска пространственных и атрибутивных коллизий'
  },
  {
    id: 5,
    title: 'ТИМ.ПРОИЗВОДСТВО',
    description: 'Информационная WEB система цифрового мониторинга и управления строительством на базе информационной модели и облаков точек лазерного сканирования'
  },
  {
    id: 6,
    title: 'ТИМ.КЛИК',
    description: 'Информационная WEB система управления ТОиР'
  }
];

// Projects data
const activeCategory = ref('all');

const categories = [
  { id: 'all', name: 'Все проекты' },
  { id: 'plugins', name: 'Плагины' },
  { id: 'converters', name: 'Конвертеры' },
  { id: 'corporate', name: 'Корпоративное ПО' },
  { id: 'ecosystem', name: 'Создание экосистемы для бизнеса' },
  { id: 'engineering', name: 'Инжиниринг ПО' }
];

const projectsList = [
  {
    id: 1,
    title: 'Создание плагина AutoCAD',
    subtitle: 'Плагин для расчета системы пожаротушения',
    category: 'plugins',
    task: 'Создать аналог зарубежного плагина ушедшего с российского рынка, для Autocad для расчета пожарного оборудования',
    implementation: 'Сделали методологию расчета пожаротушения. Далее заложили методологию в плагин для осуществления расчета',
    duration: '3,5 месяца'
  },
  {
    id: 2,
    title: 'Плагин AutoCAD',
    subtitle: 'Плагин создания КП - Торговый Дизайн - 7',
    category: 'plugins',
    task: 'Разработать плагин для автоматизации создания коммерческих предложений в сфере торгового дизайна',
    implementation: 'Создан полнофункциональный плагин с интеграцией в AutoCAD',
    duration: null
  },
  {
    id: 3,
    title: 'Объединенный плагин AutoCAD',
    subtitle: 'Объединение двух плагинов в единую систему',
    category: 'plugins',
    task: 'Объединить два отдельных плагина в один инструмент, связать с системой 1С',
    implementation: 'Создана единая система для размещения оборудования и расчета стоимости с интеграцией в 1С',
    duration: null
  }
];

const filteredProjects = computed(() => {
  if (activeCategory.value === 'all') {
    return projectsList;
  }
  return projectsList.filter(project => project.category === activeCategory.value);
});

// Team data
const teamMembers = [
  {
    id: 1,
    name: 'Журавлёв Илья',
    role: 'Советник',
    photo: '/images/team/zhuravlev.jpeg',
    description: 'Экс-генеральный директор АО «Гринатом» (2009–2025) — ИТ-интегратора Госкорпорации «Росатом» с 350 000+ пользователей. Внедрил высоконагруженные ERP-системы, платформы программной роботизации. Вывел на внешний рынок 20+ продуктов из реестра российского ПО.'
  },
  {
    id: 2,
    name: 'Смирнов Дмитрий',
    role: 'CTO',
    photo: '/images/team/smirnov.png',
    description: 'Senior backend-разработчик и архитектор высоконагруженных систем. Реализовал корпоративный портал (700+ пользователей), платформу управления строительством ГЭС-2, экосистему из 350+ плагинов для автоматизации проектирования.'
  },
  {
    id: 3,
    name: 'Косачев Александр',
    role: 'COO',
    photo: null,
    description: '15+ лет в цифровой трансформации. Руководитель отделов разработки в компаниях до 200 человек. Успешно реализовал стратегию цифровизации в рамках Индустрии 4.0: внедрение AI, ML, IoT, AR/VR и BIM-технологий.'
  }
];

// Certificates data
const certificates = [
  { id: 1, title: 'Сертификат 1', image: '/images/certificates/Certificate1.png' },
  { id: 2, title: 'Сертификат 2', image: '/images/certificates/Certificate2.png' },
  { id: 3, title: 'Сертификат 3', image: '/images/certificates/Certificate3.png' }
];

const certificateModalOpen = ref(false);
const selectedCertificate = ref<typeof certificates[0] | null>(null);

const openCertificateModal = (cert: typeof certificates[0]) => {
  selectedCertificate.value = cert;
  certificateModalOpen.value = true;
  document.body.style.overflow = 'hidden';
};

const closeCertificateModal = () => {
  certificateModalOpen.value = false;
  selectedCertificate.value = null;
  document.body.style.overflow = '';
};

// Contact form
const formData = ref({
  name: '',
  email: '',
  phone: '',
  message: ''
});

const isSubmitting = ref(false);
const submitMessage = ref('');
const submitError = ref('');

const handleSubmit = async () => {
  isSubmitting.value = true;
  submitMessage.value = '';
  submitError.value = '';

  // Simulate form submission (replace with actual API call)
  try {
    await new Promise(resolve => setTimeout(resolve, 1000));
    submitMessage.value = 'Спасибо! Ваша заявка отправлена. Мы свяжемся с вами в ближайшее время.';
    formData.value = { name: '', email: '', phone: '', message: '' };
  } catch {
    submitError.value = 'Произошла ошибка при отправке. Попробуйте позже.';
  } finally {
    isSubmitting.value = false;
  }
};

// Keyboard handlers
onMounted(() => {
  const handleKeydown = (e: KeyboardEvent) => {
    if (e.key === 'Escape') {
      if (certificateModalOpen.value) {
        closeCertificateModal();
      }
      if (mobileMenuOpen.value) {
        closeMobileMenu();
      }
    }
  };

  window.addEventListener('keydown', handleKeydown);

  onUnmounted(() => {
    window.removeEventListener('keydown', handleKeydown);
  });
});
</script>

<style>
/* CSS Variables */
:root {
  --color-primary: #5b21b6;
  --color-primary-dark: #4c1d95;
  --color-white: #ffffff;
  --color-black: #000000;
  --color-gray: #ebebeb;
  --color-text: #333333;
  --color-text-light: #666666;
}

/* Reset and base */
*,
*::before,
*::after {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

html {
  scroll-behavior: smooth;
}

body {
  font-family: 'Montserrat', sans-serif;
  font-size: 16px;
  line-height: 1.6;
  color: var(--color-text);
  background-color: var(--color-white);
}

/* Google Fonts */
@import url('https://fonts.googleapis.com/css2?family=Montserrat:wght@400;500;600;700&display=swap');

/* Container */
.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;
  width: 100%;
}

/* Section Title */
.section-title {
  font-size: 28px;
  font-weight: 700;
  text-align: center;
  margin-bottom: 60px;
  color: var(--color-black);
  letter-spacing: 2px;
}

/* Header */
.header {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  background-color: var(--color-white);
  z-index: 1000;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.05);
}

.header-content {
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 70px;
}

.logo {
  font-size: 24px;
  font-weight: 700;
  color: var(--color-black);
}

.dark .logo {
  color: var(--color-white);
}

.logo-text {
  letter-spacing: 2px;
}

.nav {
  display: flex;
  gap: 40px;
  align-items: center;
}

.nav-link {
  color: var(--color-black);
  text-decoration: none;
  font-weight: 500;
  font-size: 14px;
  transition: color 0.2s ease-in-out;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.nav-link:hover {
  color: var(--color-primary);
}

.mobile-menu-btn {
  display: none;
  flex-direction: column;
  gap: 5px;
  background: none;
  border: none;
  cursor: pointer;
  padding: 5px;
}

.burger-line {
  width: 25px;
  height: 3px;
  background-color: var(--color-black);
  transition: all 0.3s ease;
}

.burger-line-active:nth-child(1) {
  transform: rotate(45deg) translate(7px, 7px);
}

.burger-line-active:nth-child(2) {
  opacity: 0;
}

.burger-line-active:nth-child(3) {
  transform: rotate(-45deg) translate(7px, -7px);
}

/* Hero Section */
.hero {
  min-height: 700px;
  display: flex;
  align-items: center;
  padding-top: 100px;
  padding-bottom: 60px;
  background: linear-gradient(135deg, #ffffff 0%, #f8f7ff 100%);
}

.hero-content {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 60px;
  align-items: center;
}

.hero-text {
  display: flex;
  flex-direction: column;
  gap: 30px;
}

.hero-subtitle {
  font-size: 14px;
  font-weight: 600;
  color: var(--color-primary);
  letter-spacing: 2px;
  line-height: 1.4;
}

.hero-title {
  font-size: 45px;
  font-weight: 700;
  line-height: 1.2;
  color: var(--color-black);
}

.hero-buttons {
  display: flex;
  gap: 20px;
  flex-wrap: wrap;
}

.btn {
  padding: 15px 35px;
  border-radius: 30px;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s ease-in-out;
  border: 2px solid transparent;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  text-decoration: none;
  display: inline-block;
}

.btn-white {
  background-color: var(--color-white);
  color: var(--color-primary);
  border-color: var(--color-primary);
}

.btn-white:hover {
  background-color: var(--color-primary);
  color: var(--color-white);
}

.btn-primary {
  background-color: var(--color-primary);
  color: var(--color-white);
  border-color: var(--color-primary);
}

.btn-primary:hover {
  background-color: var(--color-primary-dark);
  border-color: var(--color-primary-dark);
}

.hero-image {
  display: flex;
  justify-content: center;
  align-items: center;
}

.image-placeholder {
  width: 100%;
  height: 450px;
  background: linear-gradient(135deg, #6010df 0%, #8b5cf6 100%);
  border-radius: 20px;
  box-shadow: 0 10px 40px rgba(96, 16, 223, 0.2);
}

/* Services Section */
.services {
  padding: 100px 0;
  background-color: var(--color-white);
}

.services-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
  gap: 30px;
}

.service-card {
  background-color: var(--color-white);
  border: 2px solid var(--color-gray);
  border-radius: 15px;
  padding: 40px 30px;
  transition: all 0.3s ease;
  cursor: pointer;
}

.service-card:hover {
  border-color: var(--color-primary);
  box-shadow: 0 10px 30px rgba(96, 16, 223, 0.1);
  transform: translateY(-5px);
}

.service-title {
  font-size: 20px;
  font-weight: 700;
  color: var(--color-black);
  margin-bottom: 15px;
  line-height: 1.3;
}

.service-description {
  font-size: 16px;
  color: var(--color-text-light);
  line-height: 1.6;
}

/* Products Section */
.products {
  padding: 100px 0;
  background: linear-gradient(180deg, #ffffff 0%, #f8f7ff 100%);
}

.products-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
  gap: 30px;
}

.product-card {
  background-color: var(--color-white);
  border: 2px solid var(--color-gray);
  border-radius: 15px;
  padding: 40px 30px;
  transition: all 0.3s ease;
  text-align: center;
}

.product-card:hover {
  border-color: var(--color-primary);
  box-shadow: 0 10px 30px rgba(96, 16, 223, 0.1);
  transform: translateY(-5px);
}

.product-icon {
  width: 80px;
  height: 80px;
  background: linear-gradient(135deg, var(--color-primary) 0%, #8b5cf6 100%);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto 25px;
  color: var(--color-white);
}

.product-title {
  font-size: 20px;
  font-weight: 700;
  color: var(--color-black);
  margin-bottom: 15px;
}

.product-description {
  font-size: 15px;
  color: var(--color-text-light);
  line-height: 1.6;
}

/* Projects Section */
.projects {
  padding: 100px 0;
  background-color: var(--color-white);
}

.filters {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 15px;
  margin-bottom: 50px;
}

.filter-btn {
  padding: 12px 25px;
  border: 2px solid var(--color-gray);
  border-radius: 30px;
  background-color: var(--color-white);
  color: var(--color-black);
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s ease;
  font-family: 'Montserrat', sans-serif;
}

.filter-btn:hover {
  border-color: var(--color-primary);
  color: var(--color-primary);
}

.filter-btn-active {
  background-color: var(--color-primary);
  border-color: var(--color-primary);
  color: var(--color-white);
}

.filter-btn-active:hover {
  background-color: var(--color-primary-dark);
  border-color: var(--color-primary-dark);
  color: var(--color-white);
}

.projects-grid {
  display: grid;
  gap: 40px;
}

.project-card {
  display: grid;
  grid-template-columns: 1fr 1.5fr;
  gap: 40px;
  background-color: var(--color-white);
  border: 2px solid var(--color-gray);
  border-radius: 15px;
  padding: 40px;
  transition: all 0.3s ease;
}

.project-card:hover {
  border-color: var(--color-primary);
  box-shadow: 0 10px 40px rgba(96, 16, 223, 0.1);
}

.project-image {
  display: flex;
  align-items: center;
  justify-content: center;
}

.project-image-placeholder {
  width: 100%;
  height: 300px;
  background: linear-gradient(135deg, var(--color-primary) 0%, #8b5cf6 100%);
  border-radius: 10px;
}

.project-content {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.project-title {
  font-size: 24px;
  font-weight: 700;
  color: var(--color-black);
  line-height: 1.3;
}

.project-subtitle {
  font-size: 18px;
  font-weight: 500;
  color: var(--color-primary);
  line-height: 1.4;
}

.project-details {
  display: flex;
  flex-direction: column;
  gap: 15px;
}

.detail-block {
  display: flex;
  flex-direction: column;
  gap: 5px;
}

.detail-title {
  font-size: 16px;
  font-weight: 700;
  color: var(--color-black);
}

.detail-text {
  font-size: 16px;
  color: var(--color-text-light);
  line-height: 1.6;
}

/* About Section */
.about {
  padding: 100px 0;
  background: linear-gradient(180deg, #f8f7ff 0%, #ffffff 100%);
}

.about-content {
  display: grid;
  grid-template-columns: 1.5fr 1fr;
  gap: 60px;
  align-items: center;
}

.about-text {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.about-paragraph {
  font-size: 18px;
  color: var(--color-text);
  line-height: 1.8;
}

.about-stats {
  display: flex;
  flex-direction: column;
  gap: 30px;
}

.stat-card {
  background-color: var(--color-white);
  border-radius: 15px;
  padding: 30px;
  text-align: center;
  box-shadow: 0 5px 20px rgba(0, 0, 0, 0.05);
  transition: all 0.3s ease;
}

.stat-card:hover {
  box-shadow: 0 10px 30px rgba(96, 16, 223, 0.15);
  transform: translateY(-5px);
}

.stat-number {
  font-size: 48px;
  font-weight: 700;
  color: var(--color-primary);
  margin-bottom: 10px;
}

.stat-label {
  font-size: 16px;
  font-weight: 500;
  color: var(--color-text-light);
}

/* Team Section */
.team {
  padding: 100px 0;
  background: linear-gradient(180deg, #ffffff 0%, #f8f7ff 100%);
}

.team-subtitle {
  text-align: center;
  font-size: 18px;
  color: var(--color-text-light);
  margin-bottom: 60px;
  margin-top: -40px;
}

.team-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(380px, 1fr));
  gap: 30px;
}

.team-card {
  display: flex;
  gap: 25px;
  background-color: var(--color-white);
  border-radius: 16px;
  padding: 30px;
  transition: all 0.3s ease;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.06);
}

.team-card:hover {
  box-shadow: 0 12px 40px rgba(91, 33, 182, 0.12);
  transform: translateY(-4px);
}

.team-photo {
  width: 120px;
  height: 120px;
  border-radius: 12px;
  overflow: hidden;
  flex-shrink: 0;
}

.team-photo-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.3s ease;
}

.team-card:hover .team-photo-img {
  transform: scale(1.05);
}

.team-photo-placeholder {
  width: 100%;
  height: 100%;
  background: linear-gradient(135deg, var(--color-gray) 0%, #e0e0e0 100%);
  display: flex;
  align-items: center;
  justify-content: center;
  color: #999;
}

.team-info {
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 6px;
}

.team-name {
  font-size: 20px;
  font-weight: 700;
  color: var(--color-black);
  line-height: 1.2;
}

.team-role {
  font-size: 13px;
  font-weight: 600;
  color: var(--color-primary);
  text-transform: uppercase;
  letter-spacing: 1.5px;
}

.team-description {
  font-size: 14px;
  color: var(--color-text-light);
  line-height: 1.6;
  margin-top: 8px;
}

/* Certificates Section */
.certificates {
  padding: 100px 0;
  background-color: var(--color-white);
}

.certificates-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 40px;
  align-items: start;
}

.certificate-card {
  background-color: var(--color-white);
  border-radius: 15px;
  padding: 20px;
  box-shadow: 0 5px 20px rgba(0, 0, 0, 0.1);
  transition: all 0.3s ease;
  overflow: hidden;
  cursor: pointer;
}

.certificate-card:hover {
  box-shadow: 0 10px 40px rgba(96, 16, 223, 0.15);
  transform: translateY(-5px);
}

.certificate-image {
  width: 100%;
  height: auto;
  display: block;
  border-radius: 10px;
  object-fit: contain;
}

/* Modal */
.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-color: rgba(0, 0, 0, 0.9);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 9999;
  padding: 20px;
  animation: fadeIn 0.3s ease;
}

@keyframes fadeIn {
  from { opacity: 0; }
  to { opacity: 1; }
}

.modal-content {
  position: relative;
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
}

.modal-close {
  position: absolute;
  top: 20px;
  right: 20px;
  background-color: rgba(0, 0, 0, 0.5);
  border: none;
  color: var(--color-white);
  cursor: pointer;
  padding: 12px;
  border-radius: 50%;
  transition: all 0.2s ease;
  z-index: 10001;
  display: flex;
  align-items: center;
  justify-content: center;
}

.modal-close:hover {
  background-color: rgba(96, 16, 223, 0.8);
  transform: scale(1.1);
}

.modal-close svg {
  width: 32px;
  height: 32px;
}

.modal-image {
  width: 100%;
  height: 100%;
  object-fit: contain;
  border-radius: 0;
  box-shadow: 0 0 50px rgba(0, 0, 0, 0.8);
}

/* Contacts Section */
.contacts {
  padding: 100px 0;
  background-color: var(--color-white);
}

.contacts-content {
  display: grid;
  grid-template-columns: 1fr 1.5fr;
  gap: 60px;
}

.contact-info {
  display: flex;
  flex-direction: column;
  gap: 30px;
}

.map-container {
  width: 100%;
  height: 400px;
  border-radius: 15px;
  overflow: hidden;
  box-shadow: 0 5px 20px rgba(0, 0, 0, 0.1);
}

.phone-qr-container {
  display: flex;
  align-items: center;
  gap: 30px;
  padding: 25px;
  background-color: #f8f7ff;
  border-radius: 15px;
  box-shadow: 0 5px 20px rgba(0, 0, 0, 0.05);
}

.phone-info {
  display: flex;
  gap: 20px;
  align-items: center;
  flex: 1;
}

.contact-icon {
  width: 50px;
  height: 50px;
  background-color: var(--color-primary);
  color: var(--color-white);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.contact-details {
  display: flex;
  flex-direction: column;
  gap: 5px;
}

.contact-label {
  font-size: 14px;
  font-weight: 600;
  color: #999;
  text-transform: uppercase;
  letter-spacing: 1px;
}

.contact-value {
  font-size: 20px;
  font-weight: 600;
  color: var(--color-black);
  text-decoration: none;
  transition: color 0.2s ease;
}

.contact-value:hover {
  color: var(--color-primary);
}

.qr-code {
  width: 120px;
  height: 120px;
  background-color: var(--color-white);
  border-radius: 10px;
  padding: 10px;
  box-shadow: 0 3px 10px rgba(0, 0, 0, 0.1);
  flex-shrink: 0;
}

.qr-code img {
  width: 100%;
  height: 100%;
  display: block;
}

.contact-form-wrapper {
  background-color: #f8f7ff;
  border-radius: 15px;
  padding: 40px;
}

.contact-form {
  display: flex;
  flex-direction: column;
  gap: 25px;
}

.form-group {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.form-label {
  font-size: 14px;
  font-weight: 600;
  color: var(--color-black);
}

.form-input,
.form-textarea {
  padding: 12px 16px;
  border: 2px solid var(--color-gray);
  border-radius: 8px;
  font-size: 16px;
  font-family: 'Montserrat', sans-serif;
  transition: border-color 0.2s ease;
  background-color: var(--color-white);
}

.form-input:focus,
.form-textarea:focus {
  outline: none;
  border-color: var(--color-primary);
}

.form-textarea {
  resize: vertical;
  min-height: 120px;
}

.submit-success {
  padding: 12px 20px;
  background-color: #d4edda;
  color: #155724;
  border: 1px solid #c3e6cb;
  border-radius: 8px;
  font-size: 14px;
  font-weight: 500;
}

.submit-error {
  padding: 12px 20px;
  background-color: #f8d7da;
  color: #721c24;
  border: 1px solid #f5c6cb;
  border-radius: 8px;
  font-size: 14px;
  font-weight: 500;
}

.form-submit {
  padding: 15px 35px;
  background-color: var(--color-primary);
  color: var(--color-white);
  border: none;
  border-radius: 30px;
  font-size: 16px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s ease;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  margin-top: 10px;
  font-family: 'Montserrat', sans-serif;
}

.form-submit:hover:not(:disabled) {
  background-color: var(--color-primary-dark);
  transform: translateY(-2px);
  box-shadow: 0 5px 20px rgba(96, 16, 223, 0.3);
}

.form-submit:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

/* Footer */
.footer {
  padding: 60px 0;
  background-color: #1a1a1a;
  color: var(--color-white);
}

.footer-content {
  text-align: center;
}

.footer-logo {
  font-size: 28px;
  font-weight: 700;
  color: var(--color-primary);
  letter-spacing: 2px;
  margin-bottom: 15px;
}

.footer-text {
  font-size: 16px;
  color: #999;
  margin-bottom: 20px;
}

.footer-copyright {
  font-size: 14px;
  color: #666;
}

/* Responsive */
@media (max-width: 980px) {
  .mobile-menu-btn {
    display: flex;
  }

  .nav {
    position: fixed;
    top: 70px;
    left: 0;
    width: 100%;
    height: calc(100vh - 70px);
    background-color: var(--color-white);
    flex-direction: column;
    justify-content: flex-start;
    padding-top: 40px;
    gap: 30px;
    transform: translateX(-100%);
    transition: transform 0.3s ease;
  }

  .nav-open {
    transform: translateX(0);
  }

  .nav-link {
    font-size: 18px;
  }
}

@media (max-width: 960px) {
  .section-title {
    font-size: 24px;
    margin-bottom: 40px;
  }

  .hero {
    min-height: 600px;
    padding-top: 100px;
  }

  .hero-content {
    grid-template-columns: 1fr;
    gap: 40px;
  }

  .hero-title {
    font-size: 36px;
  }

  .image-placeholder {
    height: 350px;
  }

  .services,
  .products,
  .projects,
  .about,
  .certificates,
  .contacts {
    padding: 70px 0;
  }

  .services-grid,
  .products-grid {
    grid-template-columns: 1fr;
  }

  .project-card {
    grid-template-columns: 1fr;
    gap: 25px;
    padding: 30px;
  }

  .project-image-placeholder {
    height: 250px;
  }

  .about-content {
    grid-template-columns: 1fr;
    gap: 40px;
  }

  .about-stats {
    flex-direction: row;
    flex-wrap: wrap;
  }

  .stat-card {
    flex: 1;
    min-width: 150px;
  }

  .contacts-content {
    grid-template-columns: 1fr;
    gap: 40px;
  }

  .map-container {
    height: 300px;
  }
}

@media (max-width: 640px) {
  .hero {
    min-height: auto;
    padding-top: 90px;
    padding-bottom: 40px;
  }

  .hero-title {
    font-size: 28px;
  }

  .hero-subtitle {
    font-size: 12px;
  }

  .hero-buttons {
    flex-direction: column;
    width: 100%;
  }

  .btn {
    width: 100%;
    text-align: center;
  }

  .image-placeholder {
    height: 250px;
  }

  .services,
  .products,
  .projects,
  .about,
  .certificates,
  .contacts {
    padding: 50px 0;
  }

  .service-card,
  .product-card {
    padding: 30px 20px;
  }

  .service-title,
  .product-title {
    font-size: 18px;
  }

  .service-description,
  .product-description {
    font-size: 14px;
  }

  .filters {
    gap: 10px;
  }

  .filter-btn {
    padding: 10px 20px;
    font-size: 12px;
  }

  .project-card {
    padding: 25px;
  }

  .project-title {
    font-size: 20px;
  }

  .project-subtitle {
    font-size: 16px;
  }

  .detail-title,
  .detail-text {
    font-size: 14px;
  }

  .project-image-placeholder {
    height: 200px;
  }

  .about-paragraph {
    font-size: 15px;
  }

  .about-stats {
    flex-direction: column;
  }

  .stat-number {
    font-size: 36px;
  }

  .stat-label {
    font-size: 14px;
  }

  .team-subtitle {
    font-size: 15px;
    margin-bottom: 40px;
  }

  .team-grid {
    grid-template-columns: 1fr;
  }

  .team-card {
    flex-direction: column;
    text-align: center;
    padding: 25px 20px;
  }

  .team-photo {
    width: 100px;
    height: 100px;
    margin: 0 auto;
  }

  .team-name {
    font-size: 18px;
  }

  .team-description {
    font-size: 13px;
  }

  .certificate-card {
    padding: 15px;
  }

  .modal-close {
    top: 10px;
    right: 10px;
    padding: 8px;
  }

  .modal-close svg {
    width: 24px;
    height: 24px;
  }

  .contact-form-wrapper {
    padding: 30px 20px;
  }

  .contact-value {
    font-size: 18px;
  }

  .map-container {
    height: 250px;
  }

  .phone-qr-container {
    flex-direction: column;
    gap: 20px;
    padding: 20px;
  }

  .phone-info {
    width: 100%;
  }

  .qr-code {
    width: 100px;
    height: 100px;
    padding: 8px;
  }

  .footer {
    padding: 40px 0;
  }

  .footer-logo {
    font-size: 24px;
  }

  .footer-text {
    font-size: 14px;
  }
}

/* Header Actions */
.header-actions {
  display: flex;
  align-items: center;
  gap: 15px;
}

.theme-toggle {
  background: none;
  border: 2px solid var(--color-gray);
  border-radius: 50%;
  width: 40px;
  height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.2s ease;
  color: var(--color-black);
}

.theme-toggle:hover {
  border-color: var(--color-primary);
  color: var(--color-primary);
}

/* Dark Theme */
.dark {
  --color-bg: #0f0f0f;
  --color-bg-secondary: #1a1a1a;
  --color-bg-card: #1f1f1f;
  --color-text-dark: #e5e5e5;
  --color-text-light-dark: #a3a3a3;
  --color-border-dark: #333333;
}

.dark .header {
  background-color: var(--color-bg);
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.3);
}

.dark .nav-link {
  color: var(--color-text-dark);
}

.dark .nav-link:hover {
  color: var(--color-primary);
}

.dark .burger-line {
  background-color: var(--color-text-dark);
}

.dark .theme-toggle {
  border-color: var(--color-border-dark);
  color: var(--color-text-dark);
}

.dark .hero {
  background: linear-gradient(135deg, var(--color-bg) 0%, var(--color-bg-secondary) 100%);
}

.dark .hero-title {
  color: var(--color-text-dark);
}

.dark .section-title {
  color: var(--color-text-dark);
}

.dark .services {
  background-color: var(--color-bg);
}

.dark .service-card {
  background-color: var(--color-bg-card);
  border-color: var(--color-border-dark);
}

.dark .service-card:hover {
  border-color: var(--color-primary);
  box-shadow: 0 10px 30px rgba(91, 33, 182, 0.2);
}

.dark .service-title {
  color: var(--color-text-dark);
}

.dark .service-description {
  color: var(--color-text-light-dark);
}

.dark .products {
  background: linear-gradient(180deg, var(--color-bg) 0%, var(--color-bg-secondary) 100%);
}

.dark .product-card {
  background-color: var(--color-bg-card);
  border-color: var(--color-border-dark);
}

.dark .product-card:hover {
  border-color: var(--color-primary);
  box-shadow: 0 10px 30px rgba(91, 33, 182, 0.2);
}

.dark .product-title {
  color: var(--color-text-dark);
}

.dark .product-description {
  color: var(--color-text-light-dark);
}

.dark .projects {
  background-color: var(--color-bg);
}

.dark .filter-btn {
  background-color: var(--color-bg-card);
  border-color: var(--color-border-dark);
  color: var(--color-text-dark);
}

.dark .filter-btn:hover {
  border-color: var(--color-primary);
  color: var(--color-primary);
}

.dark .filter-btn-active {
  background-color: var(--color-primary);
  border-color: var(--color-primary);
  color: var(--color-white);
}

.dark .project-card {
  background-color: var(--color-bg-card);
  border-color: var(--color-border-dark);
}

.dark .project-card:hover {
  border-color: var(--color-primary);
  box-shadow: 0 10px 40px rgba(91, 33, 182, 0.2);
}

.dark .project-title {
  color: var(--color-text-dark);
}

.dark .detail-title {
  color: var(--color-text-dark);
}

.dark .detail-text {
  color: var(--color-text-light-dark);
}

.dark .about {
  background: linear-gradient(180deg, var(--color-bg-secondary) 0%, var(--color-bg) 100%);
}

.dark .about-paragraph {
  color: var(--color-text-dark);
}

.dark .stat-card {
  background-color: var(--color-bg-card);
  box-shadow: 0 5px 20px rgba(0, 0, 0, 0.3);
}

.dark .stat-card:hover {
  box-shadow: 0 10px 30px rgba(91, 33, 182, 0.3);
}

.dark .stat-label {
  color: var(--color-text-light-dark);
}

.dark .team {
  background: linear-gradient(180deg, var(--color-bg) 0%, var(--color-bg-secondary) 100%);
}

.dark .team-subtitle {
  color: var(--color-text-light-dark);
}

.dark .team-card {
  background-color: var(--color-bg-card);
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.2);
}

.dark .team-card:hover {
  box-shadow: 0 12px 40px rgba(91, 33, 182, 0.25);
}

.dark .team-name {
  color: var(--color-text-dark);
}

.dark .team-photo-placeholder {
  background: linear-gradient(135deg, var(--color-border-dark) 0%, #444 100%);
  color: #666;
}

.dark .team-description {
  color: var(--color-text-light-dark);
}

.dark .certificates {
  background-color: var(--color-bg);
}

.dark .certificate-card {
  background-color: var(--color-bg-card);
  box-shadow: 0 5px 20px rgba(0, 0, 0, 0.3);
}

.dark .certificate-card:hover {
  box-shadow: 0 10px 40px rgba(91, 33, 182, 0.3);
}

.dark .contacts {
  background-color: var(--color-bg);
}

.dark .phone-qr-container {
  background-color: var(--color-bg-secondary);
  box-shadow: 0 5px 20px rgba(0, 0, 0, 0.3);
}

.dark .contact-label {
  color: var(--color-text-light-dark);
}

.dark .contact-value {
  color: var(--color-text-dark);
}

.dark .qr-code {
  background-color: var(--color-white);
}

.dark .contact-form-wrapper {
  background-color: var(--color-bg-secondary);
}

.dark .form-label {
  color: var(--color-text-dark);
}

.dark .form-input,
.dark .form-textarea {
  background-color: var(--color-bg-card);
  border-color: var(--color-border-dark);
  color: var(--color-text-dark);
}

.dark .form-input:focus,
.dark .form-textarea:focus {
  border-color: var(--color-primary);
}

.dark .nav {
  background-color: var(--color-bg);
}

@media (max-width: 980px) {
  .dark .nav {
    background-color: var(--color-bg);
  }
}
</style>
