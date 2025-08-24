import { createContext, useContext, useState } from 'react';
import type { ReactNode } from 'react';

export type Language = 'en' | 'es';

interface TranslationContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const translations = {
  en: {
    // Navigation
    'nav.events': 'Upcoming Events',
    'nav.house': 'The House',
    'nav.apply': 'Apply to Join',
    'nav.partner': 'Partner With Us',

    // Hero
    'hero.title': 'Vibe Code Residency',
    'hero.subtitle': 'A month-long coliving experience for builders, engineers, founders, and the magically weird.',
    'hero.date': 'October 18 - November 15, 2025',
    'hero.location': 'San Martín de los Andes, Argentina',
    'hero.apply': 'Apply to Join',
    'hero.partner': 'Partner With Us',
    'hero.edge_city': 'Edge City Patagonia →',
    'hero.form': 'Apply Now →',

    // Vision
    'vision.title': 'The Vision',
    'vision.intro': 'We\'re building a community where the impossible becomes inevitable.',
    'vision.description': 'In the heart of Patagonia, we\'re creating a space where brilliant minds converge to push the boundaries of what\'s possible. This isn\'t just a residency—it\'s a catalyst for the future.',
    'vision.overlay': 'Building the Future Together',

    // Who Is This For
    'who.title': 'Who Is This For?',
    'who.subtitle': 'We\'re looking for builders, dreamers, and creators who want to push boundaries and build the future.',
    'who.ai_agents.title': 'AI Agents & Automation',
    'who.ai_agents.description': 'Building intelligent systems that can reason, learn, and act autonomously.',
    'who.community.title': 'Community Building',
    'who.community.description': 'Creating platforms and tools that bring people together meaningfully.',
    'who.vr_3d.title': 'VR/3D & Spatial Computing',
    'who.vr_3d.description': 'Crafting immersive experiences and interfaces for the next computing paradigm.',
    'who.collective.title': 'Collective Intelligence',
    'who.collective.description': 'Designing systems that amplify human potential through collaboration.',
    'who.social.title': 'Social Tech & Coordination',
    'who.social.description': 'Building tools that help humans coordinate and cooperate at scale.',
    'who.seeking': 'We\'re seeking:',
    'who.builders': 'Builders',
    'who.engineers': 'Engineers',
    'who.founders': 'Founders',
    'who.researchers': 'Researchers',
    'who.designers': 'Designers',
    'who.weird': 'The Magically Weird',

    // Included
    'included.title': 'What to Expect',
    'included.subtitle': 'Everything you need to focus on building and connecting.',
    'included.accommodation': 'Beautiful Accommodation',
    'included.accommodation_desc': 'Comfortable private rooms in a stunning lakeside location.',
    'included.workspace': 'Dedicated Workspace',
    'included.workspace_desc': 'High-speed internet, monitors, and everything you need to build.',
    'included.meals': 'Daily Meals',
    'included.meals_desc': 'Breakfast, lunch, and dinner prepared by local chefs.',
    'included.community': 'Vibrant Community',
    'included.community_desc': 'Connect with like-minded builders and creators.',
    'included.activities': 'Outdoor Activities',
    'included.activities_desc': 'Hiking, kayaking, and exploring the natural beauty of Patagonia.',
    'included.mentorship': 'Mentorship & Support',
    'included.mentorship_desc': 'Guidance from experienced founders and industry experts.',

    // Location
    'location.title': 'The Location',
    'location.subtitle': 'San Martín de los Andes, Patagonia, Argentina',
    'location.description': 'Nestled in the heart of Patagonia, San Martín de los Andes offers breathtaking natural beauty and the perfect environment for deep work and meaningful connections.',
    'location.pristine': 'Pristine Nature',
    'location.mountain': 'Mountain Views',
    'location.lakes': 'Crystal Lakes',
    'location.trails': 'Hiking Trails',
    'location.adventure': 'Adventure Sports',
    'location.culture': 'Rich Culture',

    // Cost
    'cost.title': 'Investment',
    'cost.month': 'For the full month experience',
    'cost.includes': 'Includes:',
    'cost.accommodation': 'Accommodation',
    'cost.meals': 'All meals',
    'cost.workspace': 'Workspace access',
    'cost.activities': 'Outdoor activities',
    'cost.community': 'Community events',
    'cost.note': 'Limited spots available. Early bird pricing until September 1st.',

    // Footer
    'footer.tagline': 'A month-long coliving experience for builders, engineers, founders, and the magically weird.',
    'footer.dates': 'October 18 - November 15, 2025',
    'footer.location_short': 'San Martín de los Andes, Argentina',
    'footer.connect': 'Connect',
    'footer.edge_city': 'Edge City Patagonia →',
    'footer.apply_now': 'Apply Now →',
    'footer.admin_login': 'Admin Login →',
    'footer.focus_areas': 'Focus Areas',
    'footer.copyright': '© 2025 Vibe Code Residency. Part of the Edge City community.',
    'footer.made_with': 'Made with 🪄 for builders everywhere.',

    // Common
    'language.switch': 'Español',
  },
  es: {
    // Navigation
    'nav.events': 'Próximos Eventos',
    'nav.house': 'La Casa',
    'nav.apply': 'Aplicar',
    'nav.partner': 'Ser Socio',

    // Hero
    'hero.title': 'Residencia Vibe Code',
    'hero.subtitle': 'Una experiencia de convivencia de un mes para desarrolladores, ingenieros, fundadores y los mágicamente raros.',
    'hero.date': '18 de octubre - 15 de noviembre, 2025',
    'hero.location': 'San Martín de los Andes, Argentina',
    'hero.apply': 'Aplicar',
    'hero.partner': 'Ser Socio',
    'hero.edge_city': 'Edge City Patagonia →',
    'hero.form': 'Aplicar Ahora →',

    // Vision
    'vision.title': 'La Visión',
    'vision.intro': 'Estamos construyendo una comunidad donde lo imposible se vuelve inevitable.',
    'vision.description': 'En el corazón de la Patagonia, estamos creando un espacio donde las mentes brillantes convergen para empujar los límites de lo posible. Esto no es solo una residencia—es un catalizador para el futuro.',
    'vision.overlay': 'Construyendo el Futuro Juntos',

    // Who Is This For
    'who.title': '¿Para Quién Es Esto?',
    'who.subtitle': 'Buscamos desarrolladores, soñadores y creadores que quieran empujar límites y construir el futuro.',
    'who.ai_agents.title': 'Agentes de IA y Automatización',
    'who.ai_agents.description': 'Construyendo sistemas inteligentes que pueden razonar, aprender y actuar de forma autónoma.',
    'who.community.title': 'Construcción de Comunidad',
    'who.community.description': 'Creando plataformas y herramientas que unen a las personas de manera significativa.',
    'who.vr_3d.title': 'RV/3D y Computación Espacial',
    'who.vr_3d.description': 'Creando experiencias inmersivas e interfaces para el próximo paradigma de computación.',
    'who.collective.title': 'Inteligencia Colectiva',
    'who.collective.description': 'Diseñando sistemas que amplifican el potencial humano a través de la colaboración.',
    'who.social.title': 'Tecnología Social y Coordinación',
    'who.social.description': 'Construyendo herramientas que ayudan a los humanos a coordinarse y cooperar a escala.',
    'who.seeking': 'Buscamos:',
    'who.builders': 'Desarrolladores',
    'who.engineers': 'Ingenieros',
    'who.founders': 'Fundadores',
    'who.researchers': 'Investigadores',
    'who.designers': 'Diseñadores',
    'who.weird': 'Los Mágicamente Raros',

    // Included
    'included.title': 'Qué Esperar',
    'included.subtitle': 'Todo lo que necesitas para enfocarte en construir y conectar.',
    'included.accommodation': 'Alojamiento Hermoso',
    'included.accommodation_desc': 'Habitaciones privadas cómodas en una ubicación impresionante junto al lago.',
    'included.workspace': 'Espacio de Trabajo Dedicado',
    'included.workspace_desc': 'Internet de alta velocidad, monitores y todo lo que necesitas para construir.',
    'included.meals': 'Comidas Diarias',
    'included.meals_desc': 'Desayuno, almuerzo y cena preparados por chefs locales.',
    'included.community': 'Comunidad Vibrante',
    'included.community_desc': 'Conecta con desarrolladores y creadores afines.',
    'included.activities': 'Actividades al Aire Libre',
    'included.activities_desc': 'Senderismo, kayak y exploración de la belleza natural de la Patagonia.',
    'included.mentorship': 'Mentoría y Apoyo',
    'included.mentorship_desc': 'Orientación de fundadores experimentados y expertos de la industria.',

    // Location
    'location.title': 'La Ubicación',
    'location.subtitle': 'San Martín de los Andes, Patagonia, Argentina',
    'location.description': 'Ubicado en el corazón de la Patagonia, San Martín de los Andes ofrece una belleza natural impresionante y el ambiente perfecto para trabajo profundo y conexiones significativas.',
    'location.pristine': 'Naturaleza Prístina',
    'location.mountain': 'Vistas de Montaña',
    'location.lakes': 'Lagos Cristalinos',
    'location.trails': 'Senderos',
    'location.adventure': 'Deportes de Aventura',
    'location.culture': 'Cultura Rica',

    // Cost
    'cost.title': 'Inversión',
    'cost.month': 'Para la experiencia completa del mes',
    'cost.includes': 'Incluye:',
    'cost.accommodation': 'Alojamiento',
    'cost.meals': 'Todas las comidas',
    'cost.workspace': 'Acceso al espacio de trabajo',
    'cost.activities': 'Actividades al aire libre',
    'cost.community': 'Eventos comunitarios',
    'cost.note': 'Lugares limitados disponibles. Precio anticipado hasta el 1 de septiembre.',

    // Footer
    'footer.tagline': 'Una experiencia de convivencia de un mes para desarrolladores, ingenieros, fundadores y los mágicamente raros.',
    'footer.dates': '18 de octubre - 15 de noviembre, 2025',
    'footer.location_short': 'San Martín de los Andes, Argentina',
    'footer.connect': 'Conectar',
    'footer.edge_city': 'Edge City Patagonia →',
    'footer.apply_now': 'Aplicar Ahora →',
    'footer.admin_login': 'Inicio de Sesión Admin →',
    'footer.focus_areas': 'Áreas de Enfoque',
    'footer.copyright': '© 2025 Residencia Vibe Code. Parte de la comunidad Edge City.',
    'footer.made_with': 'Hecho con 🪄 para desarrolladores en todas partes.',

    // Common
    'language.switch': 'English',
  }
};

export const TranslationContext = createContext<TranslationContextType | undefined>(undefined);

export const useTranslation = () => {
  const context = useContext(TranslationContext);
  if (context === undefined) {
    throw new Error('useTranslation must be used within a TranslationProvider');
  }
  return context;
};

export const TranslationProvider = ({ children }: { children: ReactNode }) => {
  const [language, setLanguage] = useState<Language>('en');

  const t = (key: string): string => {
    return translations[language][key as keyof typeof translations['en']] || key;
  };

  return (
    <TranslationContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </TranslationContext.Provider>
  );
};