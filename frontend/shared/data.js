/* ══════════════════════════════════════════════════
   data.js — Datos compartidos de K-STORE
   Contiene: servicios, chats, pedidos
══════════════════════════════════════════════════ */

const services = [
    { id:1, title:'Instalación Eléctrica Residencial', worker:'Juan Rodríguez', initials:'JR', cat:'electricista', emoji:'⚡', heroColor:'linear-gradient(135deg,#7C3AED,#9333EA)', rating:4.9, reviews:127, price:'$50/hr', priceNum:50, desc:'Electricista certificado con más de 10 años de experiencia.', badge:'⭐ Top' },
    { id:2, title:'Plomería y Reparaciones',           worker:'Miguel Gómez',    initials:'MG', cat:'plomero',      emoji:'🚰', heroColor:'linear-gradient(135deg,#2563EB,#06B6D4)', rating:4.8, reviews:89,  price:'$45/hr', priceNum:45, desc:'Solución rápida a cualquier problema de plomería.', badge:'🔥 Popular' },
    { id:3, title:'Carpintería a Medida',              worker:'Pedro Martínez',  initials:'PM', cat:'carpintero',   emoji:'🔨', heroColor:'linear-gradient(135deg,#D97706,#F59E0B)', rating:5.0, reviews:56,  price:'$60/hr', priceNum:60, desc:'Muebles y carpintería de alta calidad, diseños únicos.', badge:'🏆 Mejor' },
    { id:4, title:'Pintura Profesional',               worker:'Ana Silva',       initials:'AS', cat:'pintor',       emoji:'🎨', heroColor:'linear-gradient(135deg,#EC4899,#8B5CF6)', rating:4.7, reviews:203, price:'$40/hr', priceNum:40, desc:'Pintura interior y exterior de alta durabilidad.', badge:'🔥 Popular' },
    { id:5, title:'Desarrollo Web & Apps',             worker:'Carlos Dev',      initials:'CD', cat:'tech',         emoji:'💻', heroColor:'linear-gradient(135deg,#10B981,#06B6D4)', rating:4.9, reviews:312, price:'$80/hr', priceNum:80, desc:'Desarrollo de sitios web y aplicaciones móviles.', badge:'⭐ Top' },
    { id:6, title:'Limpieza del Hogar',                worker:'Rosa Mendoza',    initials:'RM', cat:'limpieza',     emoji:'🧹', heroColor:'linear-gradient(135deg,#F59E0B,#EF4444)', rating:4.8, reviews:178, price:'$30/hr', priceNum:30, desc:'Limpieza profunda y mantenimiento del hogar.', badge:'✨ Nuevo' },
    { id:7, title:'Jardinería y Paisajismo',           worker:'Luis Verde',      initials:'LV', cat:'jardin',       emoji:'🌿', heroColor:'linear-gradient(135deg,#059669,#10B981)', rating:4.6, reviews:44,  price:'$35/hr', priceNum:35, desc:'Diseño y mantenimiento de jardines y áreas verdes.', badge:'' },
    { id:8, title:'Mecánica a Domicilio',              worker:'Roberto García',  initials:'RG', cat:'mecanico',     emoji:'🔧', heroColor:'linear-gradient(135deg,#374151,#6B7280)', rating:4.7, reviews:92,  price:'$55/hr', priceNum:55, desc:'Revisión y reparación de vehículos a domicilio.', badge:'' },
];

const chatUsers = [
    { initials:'JR', name:'Juan Rodríguez', preview:'¡Confirmado! Te veo el martes.', time:'10:32', unread:1, online:true,  msgs:[{mine:false,text:'Hola! Confirmé tu reserva para el martes 4 de marzo'},{mine:true,text:'Perfecto, muchas gracias!'},{mine:false,text:'¡Confirmado! Te veo el martes.'}] },
    { initials:'MG', name:'Miguel Gómez',   preview:'¿A qué hora puedo ir?',          time:'Ayer',  unread:1, online:false, msgs:[{mine:true,text:'Hola Miguel, ¿tienes disponibilidad para esta semana?'},{mine:false,text:'¿A qué hora puedo ir?'}] },
    { initials:'AS', name:'Ana Silva',      preview:'El proyecto quedó hermoso!',      time:'Lun',   unread:0, online:false, msgs:[{mine:false,text:'El proyecto quedó hermoso! Muchas gracias por contratar mis servicios'},{mine:true,text:'Gracias a ti, excelente trabajo!'}] },
];

const orders = [
    { id:1, service:'Instalación Eléctrica', emoji:'⚡', worker:'Juan Rodríguez', initials:'JR', status:'confirmed',  statusLabel:'Confirmado', date:'4 Mar, 2026',  time:'9:00 AM',  total:'$150', ref:'SRV-2026-0341' },
    { id:2, service:'Plomería',              emoji:'🚰', worker:'Miguel Gómez',   initials:'MG', status:'pending',    statusLabel:'Pendiente',  date:'6 Mar, 2026',  time:'10:00 AM', total:'$90',  ref:'SRV-2026-0339' },
    { id:3, service:'Limpieza del Hogar',    emoji:'🧹', worker:'Rosa Mendoza',   initials:'RM', status:'completed',  statusLabel:'Completado', date:'20 Feb, 2026', time:'8:00 AM',  total:'$60',  ref:'SRV-2026-0302' },
    { id:4, service:'Pintura Sala',          emoji:'🎨', worker:'Ana Silva',      initials:'AS', status:'cancelled',  statusLabel:'Cancelado',  date:'10 Feb, 2026', time:'11:00 AM', total:'$120', ref:'SRV-2026-0289' },
];
