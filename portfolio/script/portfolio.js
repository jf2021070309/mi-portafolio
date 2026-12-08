// Initialize AOS (Animate On Scroll)
AOS.init({
    duration: 650,
    once: true,
    mirror: false,
    offset: 50
});

// Navbar & Scroll Progress effect
window.addEventListener('scroll', function () {
    const scrollProgress = document.getElementById('scrollProgress');
    if (scrollProgress) {
        const scrollTop = window.scrollY;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
        scrollProgress.style.width = progress + '%';
    }

    const navbar = document.getElementById('mainNav');
    if (window.scrollY > 50) {
        navbar.style.background = 'rgba(10, 10, 15, 0.98)';
        navbar.style.boxShadow = '0 5px 30px rgba(0, 0, 0, 0.5)';
    } else {
        navbar.style.background = 'rgba(10, 10, 15, 0.95)';
        navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.3)';
    }
});

// Active nav link on scroll
const sections = document.querySelectorAll('section');
const navLinks = document.querySelectorAll('.nav-link');

window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (scrollY >= (sectionTop - 200)) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').slice(1) === current) {
            link.classList.add('active');
        }
    });
});

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const href = this.getAttribute('href');
        if (!href || href === '#') return;
        const target = document.querySelector(href);
        if (target) {
            const offsetTop = target.offsetTop - 80;
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });

            // Close mobile menu if open
            const navbarCollapse = document.querySelector('.navbar-collapse');
            if (navbarCollapse.classList.contains('show')) {
                navbarCollapse.classList.remove('show');
            }
        }
    });
});

// Counter animation for statistics
function animateCounter(element, target) {
    let current = 0;
    const increment = target / 100;
    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            element.textContent = target + (element.classList.contains('stat-number') && target === 100 ? '' : '+');
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(current) + (element.classList.contains('stat-number') && target === 100 ? '' : '+');
        }
    }, 20);
}

// Trigger counter animation when stats section is visible
const statsSection = document.querySelector('.stats-container');
let statsAnimated = false;

const observerOptions = {
    threshold: 0.5
};

const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting && !statsAnimated) {
            const statNumbers = document.querySelectorAll('.stat-number');
            statNumbers.forEach(stat => {
                const target = parseInt(stat.getAttribute('data-count'));
                animateCounter(stat, target);
            });
            statsAnimated = true;
        }
    });
}, observerOptions);

if (statsSection) {
    statsObserver.observe(statsSection);
}


// Typing effect for hero subtitle (optional enhancement)
const heroSubtitle = document.querySelector('.hero-subtitle');
if (heroSubtitle) {
    const text = heroSubtitle.textContent;
    heroSubtitle.textContent = '';
    let i = 0;

    function typeWriter() {
        if (i < text.length) {
            heroSubtitle.textContent += text.charAt(i);
            i++;
            setTimeout(typeWriter, 50);
        }
    }

    // Start typing effect after page load
    setTimeout(typeWriter, 500);
}

// Parallax effect for hero section
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const heroSection = document.querySelector('.hero-section');
    if (heroSection) {
        heroSection.style.transform = `translateY(${scrolled * 0.5}px)`;
    }
});

// Add reveal animation class to elements
const revealElements = document.querySelectorAll('.reveal');
const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('active');
        }
    });
}, {
    threshold: 0.1
});

revealElements.forEach(element => {
    revealObserver.observe(element);
});

// Cursor trail effect (optional, for premium feel)
document.addEventListener('mousemove', (e) => {
    const cursor = document.createElement('div');
    cursor.className = 'cursor-trail';
    cursor.style.left = e.pageX + 'px';
    cursor.style.top = e.pageY + 'px';
    document.body.appendChild(cursor);

    setTimeout(() => {
        cursor.remove();
    }, 1000);
});

// Add cursor trail styles dynamically
const style = document.createElement('style');
style.textContent = `
    .cursor-trail {
        position: absolute;
        width: 5px;
        height: 5px;
        background: radial-gradient(circle, rgba(99, 102, 241, 0.8), transparent);
        border-radius: 50%;
        pointer-events: none;
        animation: cursorFade 1s ease-out forwards;
        z-index: 9999;
    }
    
    @keyframes cursorFade {
        to {
            opacity: 0;
            transform: scale(3);
        }
    }
`;
document.head.appendChild(style);

// Lazy loading for images
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.classList.remove('lazy');
                imageObserver.unobserve(img);
            }
        });
    });

    const images = document.querySelectorAll('img[data-src]');
    images.forEach(img => imageObserver.observe(img));
}

// Add loading animation
window.addEventListener('load', () => {
    document.body.classList.add('loaded');
});

// Prevent FOUC (Flash of Unstyled Content)
document.documentElement.style.visibility = 'visible';

console.log('Portfolio loaded successfully! 🚀');

// ========== PROJECT MODAL FUNCTIONALITY ==========

// Project data
const projectsData = {
    platinium: {
        title: "Desarrollador de Software | Hotel Platinium",
        subtitle: "Abril. 2026 – Junio",
        award: "🏨 Sistema Web de Gestión Hotelera",
        description: "Desarrollé el sistema web para la gestión integral de reservas, control de disponibilidad de habitaciones en tiempo real y registro de huéspedes.",
        details: "Plataforma web diseñada para optimizar la operación diaria del Hotel Platinium, centralizando el calendario de reservas, el estado de habitaciones en tiempo real y el historial de huéspedes.",
        features: [
            "Gestión integral de reservas",
            "Control de disponibilidad de habitaciones en tiempo real",
            "Registro y seguimiento de huéspedes"
        ],
        technologies: ["Sistema Web", "Tiempo Real", "Reservas"],
        images: [
            "img/platinium/platinium1.png",
            "img/platinium/platinium2.png",
            "img/platinium/platinium3.png",
            "img/platinium/platinium4.png",
            "img/platinium/platinium5.png",
            "img/platinium/platinium6.png"
        ]
    },
    surgas: {
        title: "Analista Funcional de Sistemas y QA Junior | SurGas",
        subtitle: "Feb. 2026 – Presente",
        award: "📱 Ecosistema Móvil y Web en Tiempo Real",
        description: "Colaboré en el análisis funcional y QA para el ecosistema móvil y web de pedidos en tiempo real (Cliente, Conductor y Operadora).",
        details: "Participación activa en el levantamiento de requerimientos, validación de flujos y aseguramiento de calidad (QA) entre las aplicaciones de Cliente, Conductor y Operadora.",
        features: [
            "Análisis funcional de flujos de pedidos en tiempo real",
            "Pruebas QA en aplicaciones móviles y web",
            "Validación integral entre Cliente, Conductor y Operadora"
        ],
        technologies: ["Análisis Funcional", "QA", "Web & Móvil"],
        images: [
            "img/surgas/surgas1.png",
            "img/surgas/surgas2.png",
            "img/surgas/surgas3.png",
            "img/surgas/surgas4.png"
        ]
    },
    asistencia: {
        title: "Gestión de Asistencia y Personal (ZKTeco)",
        subtitle: "Plataforma Local con Integración Biométrica",
        award: "⏱️ Control de Asistencia Biométrico",
        description: "Plataforma local para la gestión de asistencia y personal con integración a relojes biométricos ZKTeco.",
        details: "Sistema local orientado al control de marcaciones, horarios y administración de personal mediante sincronización directa con dispositivos biométricos ZKTeco.",
        features: [
            "Integración directa con relojes biométricos ZKTeco",
            "Gestión de personal y horarios",
            "Control y reporte de asistencia"
        ],
        technologies: ["ZKTeco", "Biometría", "Asistencia"],
        images: [
            "img/asistencia/asistencia1.png",
            "img/asistencia/asistencia2.png",
            "img/asistencia/asistencia3.png",
            "img/asistencia/asistencia4.png"
        ]
    },
    appClienteSurgas: {
        title: "App Cliente SurGas",
        subtitle: "Aplicación Móvil de Pedidos",
        award: "📱 Ecosistema SurGas",
        description: "Aplicación móvil para clientes enfocada en la solicitud de pedidos de gas en tiempo real y seguimiento de entregas.",
        details: "Parte del ecosistema móvil y web de SurGas, permitiendo a los clientes realizar pedidos de forma rápida, visualizar el estado de su solicitud y hacer seguimiento en tiempo real.",
        features: [
            "Registro y gestión de pedidos en tiempo real",
            "Seguimiento del estado de entrega",
            "Integración con el panel de operadoras y conductores"
        ],
        technologies: ["Móvil", "Pedidos", "Tiempo Real"],
        images: [
            "img/app cliente surgas/cliente1.png",
            "img/app cliente surgas/cliente2.png",
            "img/app cliente surgas/cliente3.png",
            "img/app cliente surgas/cliente4.png",
            "img/app cliente surgas/cliente5.png"
        ]
    },
    appConductorSurgas: {
        title: "App Conductor SurGas",
        subtitle: "Aplicación Móvil para Repartidores",
        award: "🚚 Ecosistema SurGas",
        description: "Aplicación móvil para repartidores con gestión de rutas, recepción de pedidos asignados y actualización de estados.",
        details: "Herramienta móvil diseñada para los conductores de SurGas, facilitando la recepción de órdenes, navegación y confirmación de entregas en tiempo real.",
        features: [
            "Recepción de pedidos asignados en tiempo real",
            "Gestión de rutas y estados de entrega",
            "Sincronización continua con el panel web"
        ],
        technologies: ["Móvil", "Rutas", "Tiempo Real"],
        images: [
            "img/app conductor surgas/conductor1.png",
            "img/app conductor surgas/conductor2.png",
            "img/app conductor surgas/conductor3.png",
            "img/app conductor surgas/conductor4.png"
        ]
    },
    panelWebSurgas: {
        title: "Panel Web SurGas",
        subtitle: "Plataforma Web de Operaciones",
        award: "🖥️ Ecosistema SurGas",
        description: "Panel administrativo web para operadoras con monitoreo de pedidos, asignación de conductores y control operativo.",
        details: "Centro de control web utilizado por las operadoras para supervisar pedidos entrantes, asignar repartidores disponibles y monitorear la operación en tiempo real.",
        features: [
            "Monitoreo de pedidos en tiempo real",
            "Asignación de conductores y despacho",
            "Control operativo centralizado"
        ],
        technologies: ["Panel Web", "Operaciones", "Tiempo Real"],
        images: [
            "img/panel web surgas/panel1.png",
            "img/panel web surgas/panel2.png",
            "img/panel web surgas/panel3.png",
            "img/panel web surgas/panel4.png"
        ]
    },
    zelo: {
        title: "Zelo | Landing & Página Web",
        subtitle: "Proyecto Freelance",
        award: "🌐 Desarrollo Web & Landing Page",
        description: "Proyecto freelance enfocado en el diseño y desarrollo de landing page y sitio web moderno y responsivo.",
        details: "Desarrollo integral de presencia digital para Zelo, priorizando diseño atractivo, velocidad de carga y experiencia de usuario en dispositivos móviles y escritorio.",
        features: [
            "Diseño responsivo adaptado a móviles y escritorio",
            "Landing page orientada a conversión",
            "Optimización de rendimiento y estructura web"
        ],
        technologies: ["Freelance", "Landing Page", "Web"],
        images: [
            "img/zelo/zelo1.png",
            "img/zelo/zelo2.png",
            "img/zelo/zelo3.png",
            "img/zelo/zelo4.png"
        ]
    },
    rocaPartida: {
        title: "Roca Partida | Landing & Página Web",
        subtitle: "Proyecto Freelance",
        award: "🌐 Desarrollo Web & Landing Page",
        description: "Proyecto freelance para el desarrollo de landing page y página web corporativa optimizada para conversión.",
        details: "Sitio web y landing page desarrollado a medida para Roca Partida, destacando servicios, identidad visual y contacto directo con clientes.",
        features: [
            "Landing page y sitio web corporativo",
            "Diseño moderno y adaptable",
            "Enfoque en experiencia de usuario y contacto"
        ],
        technologies: ["Freelance", "Landing Page", "Web"],
        images: [
            "img/roca partida/roca1.png",
            "img/roca partida/roca2.png",
            "img/roca partida/roca3.png",
            "img/roca partida/roca4.png"
        ]
    },
    pagoSeguro: {
        title: "Pago Seguro | App Móvil",
        subtitle: "Notificación y Validación de Pagos",
        award: "🔒 Seguridad Financiera Móvil",
        description: "Aplicación móvil que notifica pagos del jefe hacia los empleados en tiempo real, mitigando pagos falsos.",
        details: "Solución móvil orientada a garantizar la autenticidad de los abonos realizados por empleadores a sus trabajadores mediante notificaciones verificadas y registro de transacciones.",
        features: [
            "Notificaciones en tiempo real de pagos confirmados",
            "Mitigación de comprobantes o pagos falsos",
            "Historial y verificación directa para empleados"
        ],
        technologies: ["App Móvil", "Notificaciones", "Seguridad"],
        images: [
            "img/pago seguro/pago1.png",
            "img/pago seguro/pago2.png",
            "img/pago seguro/pago3.png",
            "img/pago seguro/pago4.png"
        ]
    },
    radioXero: {
        title: "Radio Xero | PWA",
        subtitle: "Progressive Web App (Android & iOS)",
        award: "📻 Radio en Vivo Multiplataforma",
        description: "Aplicación web progresiva (PWA) instalable mediante acceso directo en Android e iOS para escuchar la radio en vivo.",
        details: "PWA diseñada para brindar acceso inmediato a la transmisión de radio desde la pantalla de inicio de cualquier dispositivo Android o iOS sin pasar por tiendas de aplicaciones.",
        features: [
            "Instalación mediante acceso directo en Android e iOS",
            "Reproducción de audio en vivo",
            "Interfaz ligera y responsiva tipo app nativa"
        ],
        technologies: ["PWA", "Android & iOS", "Streaming"],
        images: [
            "img/radioxero/radioxero1.png",
            "img/radioxero/radioxero2.png",
            "img/radioxero/radioxero3.png",
            "img/radioxero/radioxero4.png"
        ]
    },
    botVideo: {
        title: "Bot de Videos | n8n & Telegram",
        subtitle: "Flujo Automatizado Multiplataforma",
        award: "🤖 Automatización de Contenido",
        description: "Flujo automatizado en n8n: envías un enlace por Telegram y procesa, convierte, edita y publica el video en TikTok, YouTube, Facebook e Instagram.",
        details: "Pipeline completo de automatización orquestado en n8n que recibe enlaces de videos musicales vía bot de Telegram, realiza descarga, conversión y edición automática, y distribuye el contenido en múltiples redes sociales sin intervención manual.",
        features: [
            "Disparador por bot de Telegram mediante enlace",
            "Procesamiento, conversión y edición automática de video",
            "Publicación automática en TikTok, YouTube, Facebook e Instagram"
        ],
        technologies: ["n8n", "Telegram", "Automatización"],
        images: [
            "img/bot-video/botvideo1.png",
            "img/bot-video/botvideo2.png",
            "img/bot-video/botvideo3.png",
            "img/bot-video/botvideo4.png",
            "img/bot-video/botvideo5.png"
        ]
    },
    chatbotMeta: {
        title: "Chatbot WhatsApp | API Oficial de Meta",
        subtitle: "Desplegado en producción (+51 972 379 897)",
        award: "💬 Gestión de Pedidos en WhatsApp",
        description: "Chatbot de gestión de pedidos en WhatsApp configurado con la API oficial de Meta. Al terminar la conversación con el cliente, notifica al instante al administrador.",
        details: "Sistema conversacional desplegado en producción (+51 972 379 897) desarrollado con TypeScript y Node.js, usando Redis para manejo rápido de sesiones/estados de conversación y PostgreSQL para persistencia de pedidos, con alerta inmediata al administrador.",
        features: [
            "Integración con API Oficial de Meta para WhatsApp",
            "Gestión de sesiones en tiempo real con Redis y persistencia en PostgreSQL",
            "Notificación instantánea al administrador al finalizar el pedido"
        ],
        technologies: ["TypeScript", "Node.js", "Redis", "PostgreSQL", "Meta API"],
        images: [
            "img/chatbot meta/chatbot1.png",
            "img/chatbot meta/chatbot2.png",
            "img/chatbot meta/chatbot3.png",
            "img/chatbot meta/chatbot4.png",
            "img/chatbot meta/chatbot5.png",
            "img/chatbot meta/chatbot6.png",
            "img/chatbot meta/chatbot7.png"
        ]
    },
    softvet: {
        title: "Sistema Administrativo SoftVet",
        subtitle: "Sistema de escritorio en C# (.NET Framework) con SQL Server",
        award: "🏆 1er Puesto en el XXIII Concurso de Proyectos EPIS 2023-II",
        description: "SoftVet es un sistema administrativo integral para clínicas veterinarias, desarrollado como una aplicación de escritorio utilizando C# con .NET Framework en Visual Studio, y respaldado por una base de datos SQL Server.",
        details: "El proyecto implementa módulos completos de gestión que cubren los procesos esenciales de una veterinaria, integrando desde el registro de pacientes hasta reportes administrativos avanzados. El repositorio evidencia una arquitectura organizada por capas (Clases, Modelos, DataSet, Reportes, Resources), además de múltiples formularios Windows Forms que componen la interfaz del sistema. También se observa la integración de reportes, control de agenda, administración de citas, y manejo de historial clínico, indicando un desarrollo sólido y funcional.",
        features: [
            "Gestión de Usuarios y Seguridad - Registro de usuarios y empleados, módulo de inicio de sesión (FormLogin) con perfiles administrativos",
            "Administración de Clientes, Pacientes y Personal - Registro y actualización de clientes, registro de mascotas/pacientes con historial médico asociado, gestión de personal veterinario y administrativo",
            "Agenda y Citas - Programación, edición y control de citas, visualización de citas programadas, gestión de horarios del personal",
            "Módulos Clínicos - Registro de vacunación, registro de desparasitación, historial clínico detallado del paciente, emisión de recetas (FrmRecetario)",
            "Abastecimiento y Control Interno - Módulo de abastecimiento para insumos y productos, administración desde panel central (FormAdmin y MDIPrincipal)",
            "Reportes Profesionales - Generados con DataSet y SqlServerTypes, incluye: reporte de historial clínico, reportes de pacientes por cliente/DNI, estadísticas de pacientes, reporte de citas y horarios del personal, reporte de vacunas y procedimientos"
        ],
        technologies: ["C#", ".NET Framework", "Windows Forms", "SQL Server", "Visual Studio", "DataSets", "Reportes Gráficos"],
        images: ["img/softvet1.png", "img/softvet2.png", "img/softvet3.png", "img/softvet4.png"]
    },
    america: {
        title: "Gestión de Pedidos con IA – SoftPrint",
        subtitle: "Plataforma web con generación de imágenes por IA para Imprenta América",
        award: "🏆 2do Puesto – XXV Concurso EPIS 2024-II",
        description: "SoftPrint es una plataforma web completa para la gestión de pedidos en línea, desarrollada en PHP con MySQL, diseñada para optimizar el flujo de trabajo de una imprenta profesional. El sistema permite a los clientes realizar, personalizar y hacer seguimiento a sus pedidos, integrando herramientas avanzadas como IA generativa para crear bocetos y prediseños que agilizan el proceso creativo.",
        details: "El proyecto incluye tanto el panel de clientes como un panel administrativo, desde donde el personal puede gestionar pedidos, asignarlos a diseñadores, controlar inventarios, revisar pagos y mantener comunicación directa con los usuarios. Su arquitectura está compuesta por múltiples módulos PHP (login.php, pedidos.php, generarimagen.php, historial_pedidos.php, productos.php, reportes.php, etc.), reflejando una solución robusta, modular y orientada a procesos.",
        features: [
            "Módulo de Gestión de Usuarios - Registro de nuevos usuarios y validación con reCAPTCHA, autenticación de acceso y control de sesiones, edición de perfil y roles del sistema",
            "Módulo de Gestión de Pedidos - Creación y gestión completa de pedidos por parte de clientes, asignación de pedidos a diseñadores desde el panel administrativo, revisión de pedidos asignados y actualización de su estado, seguimiento de pedidos por parte del cliente, historial detallado de todos los pedidos realizados, procesamiento de pagos multicanal (incluyendo Culqi), generación de reportes de ventas y actividad",
            "Módulo de Productos - Navegación por catálogo completo, filtros, categorías y búsqueda, cálculo automático de precios según características del producto",
            "Módulo de Bocetos y Generación con IA - Creación de bocetos iniciales para pedidos personalizados, generación de imágenes mediante IA, permitiendo al cliente obtener propuestas visuales instantáneas (generarimagen.php)",
            "Módulo de Control de Inventario - Registro de ingresos y salidas de insumos, gestión de proveedores, visualización del stock actual",
            "Módulo de Alertas y Notificaciones - Alertas de bajo stock, notificaciones de recordatorio para citas programadas",
            "Módulo de Citas Automatizadas - Registro, administración y seguimiento de citas",
            "Módulo de Contacto y Comunicación - Envío de consultas desde la web (procesar_contacto.php), mapa de ubicación integrado (mapa.php)"
        ],
        technologies: ["PHP", "MySQL", "Visual Studio Code", "IA Generativa", "Culqi", "Google reCAPTCHA", "HTML5", "CSS", "JavaScript"],
        images: ["img/america1.png", "img/america2.png", "img/america3.png", "img/america4.png", "img/america5.png"]
    },
    bomberos: {
        title: "Sistema Web con RPA para Gestión de Admisiones – CGBVP",
        subtitle: "Plataforma web con automatización robótica de procesos (RPA) para el Cuerpo General de Bomberos Voluntarios del Perú",
        award: "🏆 2do Puesto – XXVII Concurso EPIS 2025-II",
        description: "Este proyecto consiste en el desarrollo de un sistema web integral, diseñado para optimizar la gestión de admisiones del Cuerpo General de Bomberos Voluntarios del Perú (CGBVP) mediante la integración de automatización robótica de procesos (RPA).",
        details: "El sistema moderniza y centraliza el proceso de inscripción de postulantes a nivel nacional, permitiendo que todas las etapas —registro, validación documental, evaluaciones, reportes, resoluciones y seguimiento— se gestionen de manera digital, eficiente y trazable. La plataforma combina PHP + MySQL para el backend, Vue.js para interacciones dinámicas en los formularios y paneles, y RPA con Power Automate para automatizar tareas repetitivas como validación de documentos, generación de resoluciones y procesamiento de informes. El repositorio muestra múltiples vistas y módulos (más de 70 archivos PHP/JS), incluyendo dashboards por rol, automatización de exámenes, carga de expedientes, administración de procesos, generación de certificados dinámicos y seguimiento por etapas.",
        features: [
            "Digitalización y Automatización de Admisiones - Registro en línea de nuevos postulantes con validación automática, automatización RPA para validar documentos, generar resoluciones, consolidar informes y mover expedientes entre etapas, centralización de datos a nivel nacional",
            "Módulos y Dashboards por Rol - Postulante: inscripción, carga de documentos, revisión de resultados, seguimiento de etapas. Encargado: evaluación de expedientes, asignación a pruebas, registro de resultados. Administrador: creación de procesos, gestión de usuarios, control total del sistema. Central Nacional: panel de control, revisión masiva de documentos y emisión de resoluciones",
            "Módulo de Evaluaciones - Examen de conocimientos, físico, médico, psicológico y de entallamiento. Ingreso de notas y resultados automatizados. Rutas específicas para manejo de archivos y evidencias",
            "Módulo de Gestión de Procesos - Definición de procesos de admisión y etapas, junta calificadora y responsables asignados, listado de procesos abiertos, activos y finalizados",
            "Módulo de Certificados y Resoluciones - Generación automática de certificados dinámicos (RPA), generación de resoluciones finales mediante bots de Power Automate",
            "Carga y Validación de Documentos - Subida de archivos con validación RPA (Frm_CargaDocumentos), evaluación del expediente y calificación automática",
            "Módulo de Notificaciones y Seguimiento - Seguimiento en tiempo real del estado del postulante, alertas y recordatorios automatizados"
        ],
        objectives: {
            general: "Desarrollar e implementar un sistema web integrado con RPA para modernizar, automatizar y asegurar la gestión de admisiones en el CGBVP, mejorando la eficiencia operativa y la transparencia institucional.",
            specific: [
                "Digitalizar y centralizar el manejo de expedientes de postulantes",
                "Automatizar las etapas clave del proceso de admisión con RPA (inscripción, validación, evaluaciones, resoluciones y reportes)",
                "Facilitar el seguimiento y la comunicación entre postulantes y responsables",
                "Garantizar seguridad, integridad y confidencialidad de datos personales"
            ]
        },
        technologies: ["PHP", "MySQL", "Vue.js", "Power Automate (RPA)", "Visual Studio Code", "HTML5", "CSS", "JavaScript"],
        images: ["img/bomberos1.png", "img/bomberos2.png", "img/bomberos3.jpg", "img/bomberos4.png", "img/bomberos5.jpg"]
    }
};

let currentSlide = 0;
let currentProject = null;

// Open project modal
function openProjectModal(projectId) {
    const project = projectsData[projectId];
    if (!project) return;

    currentProject = project;
    currentSlide = 0;

    const modal = document.getElementById('projectModal');
    const carouselImages = document.getElementById('carouselImages');
    const carouselIndicators = document.getElementById('carouselIndicators');
    const modalProjectInfo = document.getElementById('modalProjectInfo');

    // Clear previous content
    carouselImages.innerHTML = '';
    carouselIndicators.innerHTML = '';
    modalProjectInfo.innerHTML = '';

    // Load carousel images
    project.images.forEach((img, index) => {
        const slide = document.createElement('div');
        slide.className = `carousel-slide ${index === 0 ? 'active' : ''}`;
        slide.innerHTML = `<img src="${img}" alt="${project.title} - Imagen ${index + 1}">`;
        carouselImages.appendChild(slide);

        // Create indicator
        const indicator = document.createElement('div');
        indicator.className = `indicator ${index === 0 ? 'active' : ''}`;
        indicator.onclick = () => goToSlide(index);
        carouselIndicators.appendChild(indicator);
    });

    // Load project info
    let objectivesHTML = '';
    if (project.objectives) {
        objectivesHTML = `
            <h3>Objetivo General</h3>
            <p>${project.objectives.general}</p>
            
            <h3>Objetivos Específicos</h3>
            <ul>
                ${project.objectives.specific.map(obj => `<li>${obj}</li>`).join('')}
            </ul>
        `;
    }

    modalProjectInfo.innerHTML = `
        <h2>${project.title}</h2>
        <p class="project-subtitle">${project.subtitle}</p>
        <div class="project-award">
            <i class="fas fa-trophy"></i>${project.award}
        </div>
        
        <h3>Descripción del Proyecto</h3>
        <p>${project.description}</p>
        <p>${project.details}</p>
        
        <h3>Funciones principales realizadas en el proyecto</h3>
        <ul>
            ${project.features.map(feature => `<li>${feature}</li>`).join('')}
        </ul>
        
        ${objectivesHTML}
        
        <h3>Tecnologías y Herramientas Utilizadas</h3>
        <div class="tech-stack">
            ${project.technologies.map(tech => `<span class="tech-tag">${tech}</span>`).join('')}
        </div>
    `;

    // Show modal
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

// Close project modal
function closeProjectModal() {
    const modal = document.getElementById('projectModal');
    modal.classList.remove('active');
    document.body.style.overflow = 'auto';
    currentProject = null;
    currentSlide = 0;
}

// Change slide
function changeSlide(direction) {
    if (!currentProject) return;

    const slides = document.querySelectorAll('.carousel-slide');
    const indicators = document.querySelectorAll('.indicator');

    slides[currentSlide].classList.remove('active');
    indicators[currentSlide].classList.remove('active');

    currentSlide += direction;

    if (currentSlide >= slides.length) {
        currentSlide = 0;
    } else if (currentSlide < 0) {
        currentSlide = slides.length - 1;
    }

    slides[currentSlide].classList.add('active');
    indicators[currentSlide].classList.add('active');
}

// Go to specific slide
function goToSlide(index) {
    if (!currentProject) return;

    const slides = document.querySelectorAll('.carousel-slide');
    const indicators = document.querySelectorAll('.indicator');

    slides[currentSlide].classList.remove('active');
    indicators[currentSlide].classList.remove('active');

    currentSlide = index;

    slides[currentSlide].classList.add('active');
    indicators[currentSlide].classList.add('active');
}

// Keyboard navigation for modal
document.addEventListener('keydown', (e) => {
    if (!currentProject) return;

    if (e.key === 'Escape') {
        closeProjectModal();
    } else if (e.key === 'ArrowLeft') {
        changeSlide(-1);
    } else if (e.key === 'ArrowRight') {
        changeSlide(1);
    }
});


// ========== ADMIN CRUD FUNCTIONALITY ==========
const DEFAULT_PROJECTS_DATA = JSON.parse(JSON.stringify(projectsData));
let adminImages = [];

(function initAdminStorage() {
    const saved = localStorage.getItem('portfolioProjectsData');
    if (saved) {
        try {
            const parsed = JSON.parse(saved);
            Object.keys(projectsData).forEach(k => delete projectsData[k]);
            Object.assign(projectsData, parsed);
            renderProjectsGrid();
        } catch (e) {
            console.error('Error loading saved projects:', e);
        }
    }
})();

function saveProjectsToStorage() {
    localStorage.setItem('portfolioProjectsData', JSON.stringify(projectsData));
    renderProjectsGrid();
}

function renderProjectsGrid() {
    const grid = document.querySelector('.projects-grid');
    if (!grid) return;
    grid.innerHTML = '';
    Object.entries(projectsData).forEach(([id, proj], idx) => {
        const imgSrc = (proj.images && proj.images[0]) ? proj.images[0] : 'img/hero-image.jpg';
        const tagsHtml = (proj.technologies || []).slice(0, 3).map(t => `<span class="tag">${t}</span>`).join('');
        const card = document.createElement('div');
        card.className = 'project-card';
        card.setAttribute('data-aos', 'fade-up');
        card.setAttribute('data-aos-delay', String(((idx % 3) + 1) * 100));
        card.setAttribute('data-project', id);
        card.innerHTML = `
            <div class="project-image">
                <img src="${imgSrc}" alt="${proj.title}">
                <div class="project-overlay">
                    <a href="#" class="project-link" onclick="openProjectModal('${id}'); return false;"><i class="fas fa-eye"></i></a>
                </div>
            </div>
            <div class="project-content">
                <h3>${proj.title}</h3>
                <p>${proj.description}</p>
                <div class="project-tags">${tagsHtml}</div>
            </div>
        `;
        grid.appendChild(card);
    });
    if (typeof AOS !== 'undefined') AOS.refresh();
}

function openAdminModal() {
    const pass = prompt('Ingresa la contraseña de administrador:');
    if (pass !== '123456') {
        if (pass !== null) alert('Contraseña incorrecta');
        return;
    }
    document.getElementById('adminModal').style.display = 'flex';
    document.body.style.overflow = 'hidden';
    renderAdminProjectList();
    newAdminProject();
}

function closeAdminModal() {
    document.getElementById('adminModal').style.display = 'none';
    document.body.style.overflow = '';
}

function renderAdminProjectList() {
    const list = document.getElementById('adminProjectList');
    list.innerHTML = '';
    Object.entries(projectsData).forEach(([id, proj]) => {
        const row = document.createElement('div');
        row.style.cssText = 'display:flex;justify-content:space-between;align-items:center;padding:0.5rem 0.75rem;background:rgba(255,255,255,0.05);border-radius:8px;gap:0.5rem;';
        row.innerHTML = `
            <span style="font-size:0.85rem;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${proj.title}</span>
            <div style="display:flex;gap:0.3rem;flex-shrink:0;">
                <button type="button" class="btn btn-sm btn-outline-custom" onclick="editAdminProject('${id}')" style="padding:0.2rem 0.5rem;"><i class="fas fa-edit"></i></button>
                <button type="button" class="btn btn-sm btn-outline-custom" onclick="deleteAdminProject('${id}')" style="padding:0.2rem 0.5rem;border-color:#ef4444;color:#ef4444;"><i class="fas fa-trash"></i></button>
            </div>
        `;
        list.appendChild(row);
    });
}

function newAdminProject() {
    document.getElementById('adminProjectId').value = '';
    document.getElementById('adminTitle').value = '';
    document.getElementById('adminSubtitle').value = '';
    document.getElementById('adminDescription').value = '';
    document.getElementById('adminTags').value = '';
    adminImages = [];
    renderAdminImageList();
}

function editAdminProject(id) {
    const proj = projectsData[id];
    if (!proj) return;
    document.getElementById('adminProjectId').value = id;
    document.getElementById('adminTitle').value = proj.title || '';
    document.getElementById('adminSubtitle').value = proj.subtitle || '';
    document.getElementById('adminDescription').value = proj.description || '';
    document.getElementById('adminTags').value = (proj.technologies || []).join(', ');
    adminImages = [...(proj.images || [])];
    renderAdminImageList();
}

function handleAdminImageUpload(event) {
    const files = Array.from(event.target.files || []);
    files.forEach(file => {
        const reader = new FileReader();
        reader.onload = e => {
            adminImages.push(e.target.result);
            renderAdminImageList();
        };
        reader.readAsDataURL(file);
    });
    event.target.value = '';
}

function renderAdminImageList() {
    const list = document.getElementById('adminImageList');
    list.innerHTML = '';
    adminImages.forEach((src, idx) => {
        const item = document.createElement('div');
        item.style.cssText = 'display:flex;align-items:center;justify-content:space-between;background:rgba(255,255,255,0.05);padding:0.35rem 0.5rem;border-radius:6px;gap:0.5rem;';
        item.innerHTML = `
            <div style="display:flex;align-items:center;gap:0.5rem;overflow:hidden;">
                <img src="${src}" style="width:36px;height:28px;object-fit:cover;border-radius:4px;">
                <span style="font-size:0.75rem;opacity:0.8;">Imagen ${idx + 1}</span>
            </div>
            <div style="display:flex;gap:0.25rem;">
                <button type="button" class="btn btn-sm btn-outline-custom" onclick="moveAdminImage(${idx}, -1)" style="padding:0.1rem 0.4rem;">↑</button>
                <button type="button" class="btn btn-sm btn-outline-custom" onclick="moveAdminImage(${idx}, 1)" style="padding:0.1rem 0.4rem;">↓</button>
                <button type="button" class="btn btn-sm btn-outline-custom" onclick="removeAdminImage(${idx})" style="padding:0.1rem 0.4rem;color:#ef4444;">×</button>
            </div>
        `;
        list.appendChild(item);
    });
}

function moveAdminImage(idx, dir) {
    const target = idx + dir;
    if (target < 0 || target >= adminImages.length) return;
    [adminImages[idx], adminImages[target]] = [adminImages[target], adminImages[idx]];
    renderAdminImageList();
}

function removeAdminImage(idx) {
    adminImages.splice(idx, 1);
    renderAdminImageList();
}

function saveAdminProject(event) {
    event.preventDefault();
    let id = document.getElementById('adminProjectId').value;
    if (!id) id = 'proj_' + Date.now();
    const existing = projectsData[id] || {};
    const tags = document.getElementById('adminTags').value.split(',').map(s => s.trim()).filter(Boolean);
    projectsData[id] = {
        title: document.getElementById('adminTitle').value.trim(),
        subtitle: document.getElementById('adminSubtitle').value.trim(),
        award: existing.award || '🚀 Proyecto Destacado',
        description: document.getElementById('adminDescription').value.trim(),
        details: existing.details || document.getElementById('adminDescription').value.trim(),
        features: existing.features || [],
        technologies: tags,
        images: [...adminImages]
    };
    saveProjectsToStorage();
    renderAdminProjectList();
    newAdminProject();
}

function deleteAdminProject(id) {
    if (!confirm('¿Eliminar este proyecto?')) return;
    delete projectsData[id];
    saveProjectsToStorage();
    renderAdminProjectList();
    newAdminProject();
}

function resetAdminProjects() {
    if (!confirm('¿Restaurar los proyectos predeterminados?')) return;
    localStorage.removeItem('portfolioProjectsData');
    Object.keys(projectsData).forEach(k => delete projectsData[k]);
    Object.assign(projectsData, JSON.parse(JSON.stringify(DEFAULT_PROJECTS_DATA)));
    renderProjectsGrid();
    renderAdminProjectList();
    newAdminProject();
}
