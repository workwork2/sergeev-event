
import { Translations } from '../types';

export const translations: Record<string, Translations> = {
  ru: {
    nav: {
      corporate: "Для бизнеса",
      celebrations: "Праздники",
      private: "Частным лицам",
      mass: "Масштабные",
      rental: "Аренда",
      contact: "Контакты",
      locations: "Площадки",
      getQuote: "Оставить заявку",
      clientArea: "Кабинет"
    },
    hero: {
      title: "События, которые",
      titleHighlight: "Вдохновляют",
      subtitle: "Мы организуем корпоративы, свадьбы и конференции с безупречной точностью и креативом. Превратите ваше видение в реальность уже сегодня.",
      cta: "Забронировать дату",
      findEvent: "Подберите идеальное событие",
      topRated: "Топовое Агентство 2024",
      seePortfolio: "Смотреть Портфолио"
    },
    filter: {
      eventType: "Тип события",
      guests: "Гостей",
      budget: "Бюджет",
      search: "Найти решение",
      placeholderType: "Корпоратив, Свадьба..."
    },
    common: {
      whyUs: "Почему выбирают Sergeev Event",
      whatsIncluded: "Включено в пакет",
      pricing: "Варианты участия",
      bookNow: "Заказать",
      ourWorks: "Портфолио",
      calculateBudget: "Рассчитать смету",
      reviews: "4.9 Рейтинг на основе 350+ отзывов клиентов",
      learnMore: "Подробнее",
      viewAll: "Смотреть все"
    },
    home: {
      expertiseTitle: "Наша Экспертиза",
      expertiseSubtitle: "Все, что вам нужно",
      expertiseDesc: "Мы предоставляем комплексные услуги по управлению мероприятиями, адаптированные под ваши цели и аудиторию.",
      stats: {
        projects: "350+", projectsLabel: "Проектов завершено",
        years: "12", yearsLabel: "Лет опыта",
        guests: "15k", guestsLabel: "Счастливых гостей",
        support: "24/7", supportLabel: "Поддержка"
      },
      portfolioTitle: "Наше Портфолио",
      portfolioSubtitle: "Последние кейсы",
      ctaTitle: "Готовы создать что-то невероятное?",
      ctaDesc: "Получите детальную смету вашего мероприятия менее чем за минуту. Без обязательств."
    },
    quiz: {
      step: "Шаг",
      total: "Всего",
      manager: "Отвечает реальный менеджер",
      thanks: "Спасибо! Мы свяжемся с вами в ближайшее время.",
      questions: {
        q1: "Какой формат мероприятия?",
        options1: ["Корпоратив", "Конференция", "Свадьба", "День рождения", "Другое"],
        q2: "Количество гостей?",
        options2: ["10-50", "50-200", "200-1000", "1000+"],
        q3: "Предполагаемый бюджет?",
        options3: ["до 500 тыс. ₽", "500 тыс - 2 млн ₽", "2 млн - 10 млн ₽", "10 млн+ ₽"],
        q4: "Когда планируется событие?",
        options4: ["В этом месяце", "Через 3 месяца", "Полгода+", "Пока не знаю"]
      }
    },
    footer: {
      desc: "Мы создаем события, которые вдохновляют, объединяют и празднуют успех. Глобальный масштаб с персональным подходом.",
      services: "Услуги",
      company: "Компания",
      subscribe: "Подписка",
      subscribeDesc: "Получайте последние тренды event-индустрии.",
      rights: "Все права защищены.",
      privacy: "Политика конфиденциальности",
      terms: "Условия использования",
      links: {
        about: "О нас",
        portfolio: "Портфолио",
        careers: "Карьера",
        contact: "Контакты"
      }
    },
    categories: {
      corporate: {
        id: 'corporate',
        title: 'Корпоративным клиентам',
        description: 'Решения для HR-бренда, сплочения команды и стратегического развития.',
        items: [
          {
            id: 'teambuilding',
            slug: 'teambuilding',
            title: 'Тимбилдинги под ключ',
            shortDesc: 'Сплочение команды через эмоции.',
            fullDesc: 'Комплексные программы командообразования, направленные на улучшение коммуникации, выявление лидеров и повышение лояльности сотрудников.',
            image: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80',
            features: [
              'Разработка уникального сценария',
              'Подбор и аудит площадки',
              'Профессиональные ведущие',
              'Техническое обеспечение',
              'Полный кейтеринг',
              'Брендинг площадки',
              'Фото и видеоотчет (SDE)',
              'Медицинское сопровождение',
              'Трансфер',
              'Подарки',
              'Координация 24/7',
              'Закрывающие документы'
            ],
            pricing: [
              { name: 'Lite', price: 'от 5 000 ₽/чел', features: ['Типовой сценарий', 'Ведущий', 'Звук', 'Координатор'] },
              { name: 'Standard', price: 'от 15 000 ₽/чел', features: ['Индивидуальный сценарий', 'Кейтеринг', 'Фотограф', 'Трансфер', 'Брендинг'], isPopular: true },
              { name: 'VIP', price: 'от 45 000 ₽/чел', features: ['Эксклюзивная локация', 'Звезды эстрады', 'Премиум меню', 'Видеопродакшн', 'Полный консьерж'] }
            ]
          },
          {
            id: 'conferences',
            slug: 'conferences',
            title: 'Конференции и Форумы',
            shortDesc: 'Бизнес-события высокого уровня.',
            fullDesc: 'Организация деловых мероприятий любого масштаба: от закрытых встреч до международных форумов.',
            image: 'https://images.unsplash.com/photo-1544531696-60c35eb65ce2?auto=format&fit=crop&q=80',
            features: [
               'Подбор конференц-залов',
               'Регистрация участников (IT-система)',
               'Синхронный перевод',
               'Онлайн-трансляция',
               'Застройка стендов',
               'Кейтеринг (кофе-брейки)',
               'Спикерское сопровождение',
               'Полиграфия и мерч',
               'PR и работа со СМИ',
               'Фото/Видео',
               'Логистика и расселение',
               'Персональный менеджер'
            ],
            pricing: [
               { name: 'Business', price: 'от 300 000 ₽', features: ['Зал', 'Звук', 'Кофе-брейк'] },
               { name: 'Professional', price: 'от 1 000 000 ₽', features: ['Сайт', 'Регистрация', 'Трансляция', 'Мерч'], isPopular: true },
               { name: 'Global', price: 'от 5 000 000 ₽', features: ['Международный уровень', 'Экспо-зона', 'Гала-ужин'] }
            ]
          },
          {
            id: 'rafting',
            slug: 'rafting',
            title: 'Корпоративные сплавы',
            shortDesc: 'Экстремальный отдых с премиальным комфортом.',
            fullDesc: 'Сплавы по рекам России и мира. Мы объединяем дикую природу с сервисом пятизвездочного отеля.',
            image: 'https://images.unsplash.com/photo-1530866495561-507c9faab2ed?auto=format&fit=crop&q=80',
            features: [
              'Сертифицированные инструкторы',
              'Современные катамараны',
              'Полевая кухня (шеф-повар)',
              'Шатры и глэмпинг',
              'Походная баня',
              'Вечерняя программа',
              'Страхование',
              'Трансфер',
              'Спутниковая связь',
              'Гидрокостюмы',
              'Фото-сопровождение',
              'Разрешения нацпарков'
            ],
            pricing: [
              { name: 'Adventure', price: 'от 12 000 ₽/чел', features: ['Инструкторы', 'Оборудование', 'Полевая кухня'] },
              { name: 'Comfort', price: 'от 25 000 ₽/чел', features: ['Шеф-повар', 'Шатры с обогревом', 'Баня', 'Трансфер'], isPopular: true },
              { name: 'Luxury Wild', price: 'от 80 000 ₽/чел', features: ['Вертолетная заброска', 'Глэмпинг', 'Индивидуальное меню', 'VIP сопровождение'] }
            ]
          },
          {
            id: 'strategic',
            slug: 'strategic',
            title: 'Стратегические сессии',
            shortDesc: 'Бизнес-фокус и ROI.',
            fullDesc: 'Модерируемые сессии для топ-менеджмента. Помогаем найти точки роста и сформировать дорожную карту развития.',
            image: 'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&q=80',
            features: [
              'Профессиональные фасилитаторы',
              'Подбор локации',
              'Аналитика',
              'Техническое обеспечение',
              'Кофе-брейки',
              'Трансфер',
              'Workbook',
              'Пост-сопровождение',
              'Съемка',
              'Консьерж-сервис',
              'Нетворкинг',
              'Конфиденциальность'
            ],
            pricing: [
              { name: 'Focus', price: 'от 300 000 ₽', features: ['1 день', 'Модератор', 'Помещение'] },
              { name: 'Growth', price: 'от 800 000 ₽', features: ['2 дня', 'Аналитика', 'Отель 5*', 'Гала-ужин'], isPopular: true },
              { name: 'Transformation', price: 'от 2 500 000 ₽', features: ['Выезд за рубеж', 'Международные эксперты', 'Полный All Inclusive'] }
            ]
          }
        ]
      },
      celebrations: {
        id: 'celebrations',
        title: 'Праздники',
        description: 'Эмоции, которые остаются в памяти навсегда.',
        items: [
          {
            id: 'newyear',
            slug: 'newyear',
            title: 'Новогодние корпоративы',
            shortDesc: 'Магия, стиль и безупречная организация.',
            fullDesc: 'Главное событие года в формате гала-ужина, тематической вечеринки или иммерсивного шоу.',
            image: 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?auto=format&fit=crop&q=80',
            features: [
              'Концепция и сценарий',
              'Декор площадки',
              'Кейтеринг и бар',
              'Звездные ведущие',
              'Световое шоу',
              'Интерактивные зоны',
              'Подарки',
              'Логистика',
              'Фото/Видео',
              'Координация',
              'Безопасность',
              'Afterparty'
            ],
            pricing: [
              { name: 'Party', price: 'от 10 000 ₽/чел', features: ['Ведущий', 'DJ', 'Банкет', 'Декор'] },
              { name: 'Show', price: 'от 25 000 ₽/чел', features: ['Кавер-группа', 'Шоу-программа', 'Премиум декор', 'Коктейльный бар'], isPopular: true },
              { name: 'Grand', price: 'от 100 000 ₽/чел', features: ['Звезды', 'Режиссерская постановка', 'Эксклюзивное меню', 'Личный менеджер'] }
            ]
          },
          {
             id: 'anniversary',
             slug: 'anniversary',
             title: 'Юбилеи Компании',
             shortDesc: 'История успеха вашего бренда.',
             fullDesc: 'Масштабное празднование дня рождения компании. Подчеркнем достижения и вдохновим на новые победы.',
             image: 'https://images.unsplash.com/photo-1519671482538-518b5c2a9d47?auto=format&fit=crop&q=80',
             features: ['Разработка концепции "История успеха"', 'Брендинг территории', 'Фильм о компании', 'Награждение сотрудников', 'Шоу дронов', 'Торт-гигант', 'Выступление хедлайнеров', 'Салют', 'VIP-зона для партнеров', 'Кейтеринг', 'Логистика', 'Охрана'],
             pricing: [
                { name: 'Silver', price: 'от 1 000 000 ₽', features: ['Банкет', 'Ведущий', 'Программа'] },
                { name: 'Gold', price: 'от 3 000 000 ₽', features: ['Известные артисты', 'Световое шоу', 'Декор'], isPopular: true },
                { name: 'Platinum', price: 'от 10 000 000 ₽', features: ['Стадионный масштаб', 'ТВ-трансляция', 'Мировые звезды'] }
             ]
          }
        ]
      },
      private: {
        id: 'private',
        title: 'Частные события',
        description: 'Эксклюзивные мероприятия для вас и ваших близких.',
        items: [
          {
            id: 'weddings',
            slug: 'weddings',
            title: 'Свадьбы под ключ',
            shortDesc: 'Ваша идеальная история любви.',
            fullDesc: 'Создаем свадьбы, достойные обложек журналов. От камерных ужинов до грандиозных торжеств в замках.',
            image: 'https://images.unsplash.com/photo-1511285560982-1351cdeb9821?auto=format&fit=crop&q=80',
            features: [
              'Свадебный распорядитель',
              'Стилистика и декор',
              'Подбор локации',
              'Режиссура церемонии',
              'Меню и дегустация',
              'Технический продакшн',
              'Образы',
              'Логистика гостей',
              'Программа',
              'Торт',
              'Полиграфия',
              'Юридическое сопровождение'
            ],
            pricing: [
              { name: 'Chamber', price: 'от 1.5 млн ₽', features: ['До 30 гостей', 'Уютная локация', 'Живая музыка'] },
              { name: 'Classic', price: 'от 4 млн ₽', features: ['До 80 гостей', 'Полный декор', 'Кавер-группа', 'Режиссура'], isPopular: true },
              { name: 'Royal', price: 'от 15 млн ₽', features: ['Масштаб', 'Звезды', 'Несколько дней', 'Зарубеж'] }
            ]
          },
          {
             id: 'kids',
             slug: 'kids',
             title: 'Детские праздники',
             shortDesc: 'Сказка, ожившая наяву.',
             fullDesc: 'Организация уникальных детских дней рождения с любимыми героями, квестами и обучающими мастер-классами.',
             image: 'https://images.unsplash.com/photo-1530103862676-de3c9da59af7?auto=format&fit=crop&q=80',
             features: ['Аниматоры-актеры', 'Тематический кенди-бар', 'Шоу мыльных пузырей / Научное шоу', 'Безопасный декор', 'Фотозона', 'Аквагрим', 'Мастер-классы', 'Детское меню', 'Торт', 'Подарки гостям', 'Координатор', 'Няни'],
             pricing: [
                { name: 'Mini', price: 'от 50 000 ₽', features: ['Аниматор', 'Шоу', 'Фотограф'] },
                { name: 'Super', price: 'от 150 000 ₽', features: ['Декор', 'Кенди-бар', 'Шоу программа', 'Видео'], isPopular: true },
                { name: 'Wonderland', price: 'от 500 000 ₽', features: ['Полная застройка', 'Иммерсивный спектакль', 'Звезды'] }
             ]
          }
        ]
      },
      rental: {
        id: 'rental',
        title: 'Аренда и Сервис',
        description: 'Техническое обеспечение и подбор персонала.',
        items: [
           {
            id: 'equipment',
            slug: 'equipment',
            title: 'Звук и Свет',
            shortDesc: 'Райдерное оборудование.',
            fullDesc: 'Аренда профессионального сценического оборудования для мероприятий любого масштаба.',
            image: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?auto=format&fit=crop&q=80',
            features: [
              'L-Acoustics/d&b',
              'GrandMA пульты',
              'Светодиодные экраны',
              'Конструкции Layher',
              'Бэклайн',
              'Монтаж/Демонтаж',
              'Работа техников',
              '3D визуализация',
              'Генераторы',
              'Доставка',
              'Страхование',
              'Техническая дирекция'
            ],
            pricing: [
              { name: 'Basic Set', price: 'от 50 000 ₽', features: ['Комплект звука 2кВт', 'Базовый свет', 'Микрофоны'] },
              { name: 'Concert', price: 'от 300 000 ₽', features: ['Линейный массив', 'Световое шоу', 'Экран'], isPopular: true },
              { name: 'Festival', price: 'от 2 000 000 ₽', features: ['Полный технический продакшн сцены под ключ'] }
            ]
          }
        ]
      }
    }
  },
  en: {
    nav: {
      corporate: "Corporate",
      celebrations: "Celebrations",
      private: "Private",
      mass: "Large Scale",
      rental: "Rental",
      contact: "Contact",
      locations: "Locations",
      getQuote: "Request Quote",
      clientArea: "Client Area"
    },
    hero: {
      title: "Events That",
      titleHighlight: "Inspire",
      subtitle: "We organize corporate events, weddings, and conferences with precision and creativity. Turn your vision into reality today.",
      cta: "Book Now",
      findEvent: "Find Your Perfect Event",
      topRated: "Top Rated Agency 2024",
      seePortfolio: "See Portfolio"
    },
    filter: {
      eventType: "Event Type",
      guests: "Guests",
      budget: "Budget",
      search: "Find Solution",
      placeholderType: "Corporate, Wedding..."
    },
    common: {
      whyUs: "Why Sergeev Event",
      whatsIncluded: "What's Included",
      pricing: "Packages",
      bookNow: "Book Now",
      ourWorks: "Portfolio",
      calculateBudget: "Get Estimate",
      reviews: "4.9 Rating based on 350+ reviews",
      learnMore: "Learn More",
      viewAll: "View All Works"
    },
    home: {
      expertiseTitle: "Our Expertise",
      expertiseSubtitle: "Everything You Need",
      expertiseDesc: "We provide comprehensive event management services tailored to your specific goals and audience.",
      stats: {
        projects: "350+", projectsLabel: "Projects Completed",
        years: "12", yearsLabel: "Years Experience",
        guests: "15k", guestsLabel: "Happy Guests",
        support: "24/7", supportLabel: "Live Support"
      },
      portfolioTitle: "Our Portfolio",
      portfolioSubtitle: "Latest Success Stories",
      ctaTitle: "Ready to create something amazing?",
      ctaDesc: "Get a detailed cost estimate for your event in less than a minute. No obligations."
    },
    quiz: {
      step: "Step",
      total: "Total",
      manager: "Real manager replies",
      thanks: "Thank you! We will contact you shortly.",
      questions: {
        q1: "What is the event format?",
        options1: ["Corporate", "Conference", "Wedding", "Birthday", "Other"],
        q2: "Number of guests?",
        options2: ["10-50", "50-200", "200-1000", "1000+"],
        q3: "Estimated budget?",
        options3: ["< $10k", "$10k - $50k", "$50k - $200k", "$200k+"],
        q4: "Event date?",
        options4: ["This month", "In 3 months", "6 months+", "Don't know yet"]
      }
    },
    footer: {
      desc: "We create events that inspire, connect, and celebrate success. Global reach with personal touch.",
      services: "Services",
      company: "Company",
      subscribe: "Subscribe",
      subscribeDesc: "Get the latest trends in event management.",
      rights: "All rights reserved.",
      privacy: "Privacy Policy",
      terms: "Terms of Use",
      links: {
        about: "About Us",
        portfolio: "Portfolio",
        careers: "Careers",
        contact: "Contact"
      }
    },
    categories: {
      corporate: {
        id: 'corporate',
        title: 'Corporate Events',
        description: 'Solutions for HR brand, team building and strategic development.',
        items: [
          {
            id: 'teambuilding',
            slug: 'teambuilding',
            title: 'Turnkey Team Building',
            shortDesc: 'Team bonding through emotions.',
            fullDesc: 'Comprehensive team building programs aimed at improving communication, identifying leaders and increasing employee loyalty.',
            image: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80',
            features: [
              'Unique scenario development',
              'Venue selection and audit',
              'Professional hosts',
              'Technical support',
              'Full catering',
              'Branding',
              'Photo/Video (SDE)',
              'Medical support',
              'Transfer',
              'Prizes',
              '24/7 Coordination',
              'Documents'
            ],
            pricing: [
              { name: 'Lite', price: 'from $70/person', features: ['Scenario', 'Host', 'Sound', 'Coordinator'] },
              { name: 'Standard', price: 'from $200/person', features: ['Custom Scenario', 'Catering', 'Photo', 'Transfer'], isPopular: true },
              { name: 'VIP', price: 'from $600/person', features: ['Exclusive Venue', 'Celebrities', 'Premium Menu', 'Video Production'] }
            ]
          },
          {
             id: 'conferences',
             slug: 'conferences',
             title: 'Conferences & Forums',
             shortDesc: 'High-level business events.',
             fullDesc: 'Organizing business events of any scale: from private meetings to international forums.',
             image: 'https://images.unsplash.com/photo-1544531696-60c35eb65ce2?auto=format&fit=crop&q=80',
             features: ['Venue selection', 'IT Registration', 'Translation', 'Broadcasting', 'Expo setup', 'Catering', 'Speaker support', 'Printing', 'PR', 'Photo/Video', 'Logistics', 'Manager'],
             pricing: [
                { name: 'Business', price: 'from $4k', features: ['Hall', 'Sound', 'Coffee'] },
                { name: 'Professional', price: 'from $15k', features: ['Website', 'Registration', 'Stream', 'Merch'], isPopular: true },
                { name: 'Global', price: 'from $70k', features: ['International', 'Expo', 'Gala Dinner'] }
             ]
          },
           {
            id: 'rafting',
            slug: 'rafting',
            title: 'Corporate Rafting',
            shortDesc: 'Extreme leisure with premium comfort.',
            fullDesc: 'Rafting on rivers worldwide. Combining wild nature with 5-star hotel service.',
            image: 'https://images.unsplash.com/photo-1530866495561-507c9faab2ed?auto=format&fit=crop&q=80',
            features: ['Certified instructors', 'Modern equipment', 'Chef catering', 'Glamping', 'Sauna', 'Safety gear', 'Transfers', 'Permits', 'Satellite phone', 'Photo', 'Evening program', 'Insurance'],
            pricing: [
               { name: 'Adventure', price: 'from $150/person', features: ['Instructors', 'Equipment', 'Field Kitchen'] },
              { name: 'Comfort', price: 'from $350/person', features: ['Chef', 'Heated Tents', 'Sauna', 'Transfer'], isPopular: true },
              { name: 'Luxury Wild', price: 'from $1000/person', features: ['Helicopter', 'Glamping', 'VIP Menu', 'Concierge'] }
            ]
          },
           {
            id: 'strategic',
            slug: 'strategic',
            title: 'Strategic Sessions',
            shortDesc: 'Focus on ROI.',
            fullDesc: 'Moderated sessions for top management.',
            image: 'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&q=80',
            features: ['Facilitators', 'Venue', 'Analytics', 'Tech', 'Catering', 'Transfer', 'Materials', 'Follow-up', 'Photo/Video', 'Concierge', 'Networking', 'Privacy'],
            pricing: [
              { name: 'Focus', price: 'from $4k', features: ['1 day', 'Moderator', 'Venue'] },
              { name: 'Growth', price: 'from $10k', features: ['2 days', 'Analytics', '5* Hotel', 'Dinner'], isPopular: true },
              { name: 'Transformation', price: 'from $35k', features: ['Abroad', 'Global Experts', 'All Inclusive'] }
            ]
          }
        ]
      },
      celebrations: {
        id: 'celebrations',
        title: 'Celebrations',
        description: 'Emotions that last forever.',
        items: [
           {
            id: 'newyear',
            slug: 'newyear',
            title: 'New Year Corporate',
            shortDesc: 'Magic, style and flawless organization.',
            fullDesc: 'The main event of the year.',
            image: 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?auto=format&fit=crop&q=80',
            features: ['Concept', 'Decor', 'Catering', 'Hosts', 'Show', 'Interactive', 'Gifts', 'Logistics', 'Production', 'Coordination', 'Security', 'Afterparty'],
            pricing: [
               { name: 'Party', price: 'from $150/pp', features: ['Host', 'DJ', 'Banquet', 'Decor'] },
              { name: 'Show', price: 'from $350/pp', features: ['Cover band', 'Show', 'Premium Decor', 'Bar'], isPopular: true },
              { name: 'Grand', price: 'from $1500/pp', features: ['Stars', 'Director', 'Exclusive Menu', 'Personal Manager'] }
            ]
          },
          {
             id: 'anniversary',
             slug: 'anniversary',
             title: 'Company Anniversary',
             shortDesc: 'Your brand success story.',
             fullDesc: 'Large-scale celebration of the company birthday. Highlighting achievements and inspiring new victories.',
             image: 'https://images.unsplash.com/photo-1519671482538-518b5c2a9d47?auto=format&fit=crop&q=80',
             features: ['Concept', 'Branding', 'Company Movie', 'Awards', 'Drone Show', 'Giant Cake', 'Headliners', 'Fireworks', 'VIP Zone', 'Catering', 'Logistics', 'Security'],
             pricing: [
                { name: 'Silver', price: 'from $15k', features: ['Banquet', 'Host', 'Program'] },
                { name: 'Gold', price: 'from $40k', features: ['Artists', 'Light Show', 'Decor'], isPopular: true },
                { name: 'Platinum', price: 'from $150k', features: ['Stadium', 'TV', 'Global Stars'] }
             ]
          }
        ]
      },
      private: {
        id: 'private',
        title: 'Private Events',
        description: 'Exclusive events for you.',
        items: [
           {
            id: 'weddings',
            slug: 'weddings',
            title: 'Turnkey Weddings',
            shortDesc: 'Your perfect love story.',
            fullDesc: 'We create magazine-cover worthy weddings.',
            image: 'https://images.unsplash.com/photo-1511285560982-1351cdeb9821?auto=format&fit=crop&q=80',
            features: ['Planner', 'Style', 'Venue', 'Director', 'Menu', 'Tech', 'Style', 'Logistics', 'Program', 'Cake', 'Print', 'Legal'],
            pricing: [
               { name: 'Chamber', price: 'from $20k', features: ['30 guests', 'Cozy', 'Live Music'] },
              { name: 'Classic', price: 'from $50k', features: ['80 guests', 'Decor', 'Cover band'], isPopular: true },
              { name: 'Royal', price: 'from $200k', features: ['Scale', 'Stars', 'Multi-day', 'Abroad'] }
            ]
          },
          {
             id: 'kids',
             slug: 'kids',
             title: 'Kids Parties',
             shortDesc: 'Fairytale coming to life.',
             fullDesc: 'Unique kids birthdays with favorite heroes, quests and workshops.',
             image: 'https://images.unsplash.com/photo-1530103862676-de3c9da59af7?auto=format&fit=crop&q=80',
             features: ['Actors', 'Candy bar', 'Bubble Show', 'Safe Decor', 'Photozone', 'Face paint', 'Workshops', 'Kids Menu', 'Cake', 'Gifts', 'Coordinator', 'Nannies'],
             pricing: [
                { name: 'Mini', price: 'from $700', features: ['Animator', 'Show', 'Photo'] },
                { name: 'Super', price: 'from $2k', features: ['Decor', 'Candy Bar', 'Show Program'], isPopular: true },
                { name: 'Wonderland', price: 'from $7k', features: ['Full Production', 'Immersive', 'Stars'] }
             ]
          }
        ]
      },
      rental: {
        id: 'rental',
        title: 'Rental & Service',
        description: 'Equipment and Staff.',
        items: [
           {
            id: 'equipment',
            slug: 'equipment',
            title: 'Sound & Light',
            shortDesc: 'Rider equipment.',
            fullDesc: 'Professional stage equipment rental.',
            image: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?auto=format&fit=crop&q=80',
            features: ['L-Acoustics', 'GrandMA', 'LED Screens', 'Layher', 'Backline', 'Setup', 'Techs', '3D Viz', 'Generators', 'Delivery', 'Insurance', 'Direction'],
            pricing: [
               { name: 'Basic', price: 'from $700', features: ['2kW Sound', 'Basic Light', 'Mics'] },
              { name: 'Concert', price: 'from $4k', features: ['Line Array', 'Light Show', 'Screen'], isPopular: true },
              { name: 'Festival', price: 'from $30k', features: ['Full Stage Production'] }
            ]
          }
        ]
      }
    }
  }
};
