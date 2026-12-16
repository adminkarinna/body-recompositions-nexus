/* BODY RECOMPOSITIONS · NEXUS KNOWLEDGE 2.0
   Toda la configuración editorial editable está aquí.
   Los precios son de EBOOKS digitales (null hasta fijar tarifa real).
   Datos de reputación solo se muestran si los compruebas y activas.
*/
window.BR_CONFIG = {
  whatsapp:'56986743340', whatsappDisplay:'+56 9 8674 3340',
  instagram:'', email:'', year:2026,
  verifiedSocialProof: false,
  rating:'5,0', verifiedCustomers:'+1.000',
  logo:'assets/img/logo-br.png',
  storeType:'ebooks', currency:'CLP'
};
window.BR_CATEGORIES = [
 {id:'metabolismo',name:'Metabolismo',sub:'Incretinas · GLP-1 · GIP',icon:'activity',tone:'ice',desc:'Señalización hormonal, apetito y metabolismo energético.'},
 {id:'estetica',name:'Estética & piel',sub:'GHK-Cu · formulaciones',icon:'sparkles',tone:'lilac',desc:'Péptidos de cobre, matriz extracelular y dermocosmética.'},
 {id:'longevidad',name:'Longevidad',sub:'NAD+ · investigación celular',icon:'infinity',tone:'peach',desc:'Envejecimiento, metabolismo celular y evidencia crítica.'},
 {id:'recuperacion',name:'Recuperación',sub:'BPC-157 · TB-500',icon:'heart-pulse',tone:'mint',desc:'Investigación preclínica, reparación tisular y seguridad.'},
 {id:'laboratorio',name:'Laboratorio',sub:'Fundamentos y bioseguridad',icon:'flask',tone:'silver',desc:'Conceptos de investigación, materiales y procedimientos de laboratorio.'}
];
const SRC = {
 reta:'https://www.lilly.com/news/stories/what-to-know-about-retatrutide',
 triumph:'https://www.nejm.org/doi/full/10.1056/NEJMoa2604169',
 tirz:'https://www.fda.gov/news-events/press-announcements/fda-approves-new-medication-chronic-weight-management',
 ghk:'https://pubmed.ncbi.nlm.nih.gov/42797253/',
 nad:'https://pubmed.ncbi.nlm.nih.gov/41655607/',
 bpc:'https://pubmed.ncbi.nlm.nih.gov/42937313/',
 epi:'https://pmc.ncbi.nlm.nih.gov/articles/PMC13664938/',
 bac:'https://www.cdc.gov/injection-safety/hcp/clinical-guidance/index.html',
 isp:'https://www.ispch.cl/alerta/alerta-de-productos-farmaceuticos-sin-registro-falsificados-alerta-a-la-comunidad-sobre-el-producto-comercializado-como-retatrutide-10-mg-y-retatrutide-20-mg/'
};
const P = (id,name,code,category,description,accent,contents,sources,featured=false,status='Contenido científico')=>({
 id,name,code,category,description,accent,contents,sources,featured,status,
 price:null,format:'Ebook digital · PDF',cover:`assets/img/book-${id}.svg`
});
window.BR_PRODUCTS = [
 P('reta10','Reta 10mg','RT / 10','metabolismo','Una introducción al agonismo triple GLP-1, GIP y glucagón, sus hipótesis biológicas y el estado clínico de la retatrutida.','#96C9EC',['Qué son las incretinas','Triple agonismo y señalización','Qué se investiga en obesidad','Riesgos y limitaciones de la evidencia','Glosario y lecturas científicas'],[SRC.reta,SRC.triumph,SRC.isp],true,'Molécula en investigación'),
 P('reta20','Reta 20mg','RT / 20','metabolismo','Lectura crítica de ensayos con retatrutida: desenlaces, comparadores, población estudiada y hallazgos sobre peso y glucosa.','#B7A8FF',['Interpretar un ensayo fase 3','Resultados y significancia clínica','Diferencia entre promedio y respuesta individual','Eventos adversos reportados','Marco regulatorio'],[SRC.triumph,SRC.reta],true,'Molécula en investigación'),
 P('reta30','Reta 30mg','RT / 30','metabolismo','Evidencia, seguridad y farmacovigilancia: cómo distinguir datos publicados de afirmaciones comerciales sobre retatrutida.','#8DDFD4',['De la hipótesis a la aprobación','Farmacovigilancia','Sesgos frecuentes al leer resultados','Qué significa no estar autorizado','Referencias comentadas'],[SRC.reta,SRC.isp]),
 P('reta40','Reta 40mg bolígrafo','RT / 40','metabolismo','Guía de alfabetización científica sobre formulaciones, dispositivos y diferencias entre investigaciones clínicas y presentaciones comerciales.','#FFD68D',['Conceptos de formulación y dispositivos','Ensayos y diseño de protocolos','Qué indica una ficha regulatoria','Seguridad y verificación de fuentes','Preguntas frecuentes sin instrucciones de uso'],[SRC.reta,SRC.isp],false,'Sin instrucciones de administración'),
 P('tirz10','Tirzepatide 10mg','TZ / 10','metabolismo','Explora el agonismo dual GIP/GLP-1 y la evidencia clínica disponible en entornos médicos regulados.','#97D1E9',['GLP-1 y GIP explicados','Agonismo dual','Ensayos y medidas de resultado','Efectos adversos conocidos','Diferencias regulatorias entre países'],[SRC.tirz],true,'La autorización depende del país'),
 P('ghk4','Ghk-cu GPlabs 4','GHK / 04','estetica','Edición solicitada para revisar bases del complejo GHK-Cu y su uso como objeto de estudio en ciencia de materiales y piel.','#BBA6EB',['Estructura del péptido con cobre','Matriz extracelular','Investigación de formulaciones','Límites de evidencia humana','Bibliografía'],[SRC.ghk],false,'Nombre de edición por validar'),
 P('ghk100','Ghk-cu 100mg','GHK / 100','estetica','Fundamentos de GHK-Cu: colágeno, señalización celular y estado de la investigación preclínica y dermatológica.','#99D8D4',['Qué es GHK-Cu','Matriz extracelular y colágeno','Hallazgos en modelos de laboratorio','Evidencia humana limitada','Seguridad y lecturas críticas'],[SRC.ghk],true,'Evidencia humana limitada'),
 P('epitanol','Epithalon','EPT / 01','longevidad','Tema editorial reservado para la revisión de investigaciones sobre péptidos asociados a biología del envejecimiento. Confirmar el nombre antes de publicar.','#C6ABF4',['Nomenclatura y verificación del compuesto','Historia de la investigación','Hipótesis mecanísticas','Calidad de la evidencia clínica','Preguntas abiertas'],[SRC.epi],false,'Nombre por confirmar'),
 P('nad','Nad+','NAD / 01','longevidad','NAD+ como cofactor del metabolismo celular y una mirada crítica a los estudios humanos sobre longevidad.','#F2C4A9',['Qué es NAD+','Metabolismo y biología mitocondrial','Estudios de precursores','Limitaciones de evidencia clínica','Fuentes y revisión de afirmaciones'],[SRC.nad],true,'No implica beneficios clínicos demostrados'),
 P('bpc-tb','Bpc-157+TB500','BPC / TB','recuperacion','Investigación preclínica de reparación tisular y diferencias entre modelos animales y evidencia clínica humana.','#B2E0C7',['Qué es BPC-157','TB-500 y nomenclatura','Estudios preclínicos','Ausencia de evidencia clínica robusta','Riesgos regulatorios y calidad'],[SRC.bpc],false,'Investigación preclínica'),
 P('crema-ghk','Crema Ghk-cu','GHK / CR','estetica','Ciencia de formulaciones cosméticas con péptidos de cobre: barrera cutánea, estabilidad y evaluación de estudios tópicos.','#E8BFC9',['Péptidos en dermocosmética','Formulaciones tópicas','Barrera y matriz dérmica','Interpretar ensayos cosméticos','Buenas prácticas y fuentes'],[SRC.ghk],false,'Guía de formulaciones, no crema física'),
 P('serum-ghk','Serum ghk','GHK / SR','estetica','Explora vehículos cosméticos, formulación de sérums y qué evidencia existe sobre péptidos de cobre de aplicación tópica.','#B8CCF6',['Sérum: conceptos de formulación','Estabilidad y compatibilidad','Evidencia y tamaño de efecto','Claims cosméticos responsables','Lecturas recomendadas'],[SRC.ghk],false,'Guía digital, no sérum físico'),
 P('agua-bac','Agua Bacteriostática','LAB / 01','laboratorio','Introducción a la terminología de soluciones estériles y principios generales de bioseguridad. No incluye instrucciones de reconstitución.','#BCC7D8',['Qué significa bacteriostático','Conceptos de asepsia','Control de contaminación','Buenas prácticas informativas','Marco de seguridad en laboratorio'],[SRC.bac],false,'Sin pautas de preparación ni aplicación')
];
window.BR_PRODUCTS.find(p=>p.id==='reta10').cover='assets/img/ebooks/reta10mg.png';
window.BR_PRODUCTS.find(p=>p.id==='reta20').cover='assets/img/ebooks/reta20.png';
window.BR_PRODUCTS.find(p=>p.id==='tirz10').cover='assets/img/ebooks/tirzepatida.png';
window.BR_PRODUCTS.find(p=>p.id==='ghk100').cover='assets/img/ebooks/ghk.png';
window.BR_PRODUCTS.find(p=>p.id==='reta30').cover='assets/img/ebooks/reta30.png';
window.BR_PRODUCTS.find(p=>p.id==='reta40').cover='assets/img/ebooks/retaboli.png';
window.BR_PRODUCTS.find(p=>p.id==='nad').cover='assets/img/ebooks/nad.png';
window.BR_PRODUCTS.find(p=>p.id==='epitanol').cover='assets/img/ebooks/epithalon.png';
window.BR_PRODUCTS.find(p=>p.id==='agua-bac').cover='assets/img/ebooks/agua bac.png';
window.BR_PRODUCTS.find(p=>p.id==='bpc-tb').cover='assets/img/ebooks/bpc.png';
window.BR_PRODUCTS.find(p=>p.id==='ghk4').cover='assets/img/ebooks/ghkgp.png';
window.BR_PRODUCTS.find(p=>p.id==='reta10').price=125990;
window.BR_PRODUCTS.find(p=>p.id==='reta20').price=199990;
window.BR_PRODUCTS.find(p=>p.id==='reta30').price=299990;
window.BR_PRODUCTS.find(p=>p.id==='reta40').price=299990;
window.BR_PRODUCTS.find(p=>p.id==='tirz10').price=99990;
window.BR_ARTICLES = [
 {category:'CIENCIA METABÓLICA',time:'NOV 2026',title:'El auge de los agonistas múltiples',desc:'Qué significa la activación de GLP-1, GIP y glucagón, y cómo leer resultados de ensayos clínicos.',href:SRC.reta,tone:'ice',tag:'01 / INVESTIGACIÓN'},
 {category:'EVIDENCIA CLÍNICA',time:'2026',title:'Retatrutida: estado de la investigación',desc:'La molécula se encuentra en investigación. Los datos deben interpretarse con seguridad y contexto regulatorio.',href:SRC.triumph,tone:'lilac',tag:'02 / ACTUALIDAD'},
 {category:'BIOLOGÍA CUTÁNEA',time:'2026',title:'GHK-Cu y la ciencia del tejido',desc:'Una revisión distingue hallazgos preclínicos de evidencia humana y evita atribuir beneficios no demostrados.',href:SRC.ghk,tone:'mint',tag:'03 / REVISIÓN'},
 {category:'LONGEVIDAD',time:'2026',title:'NAD+: promesas y evidencia disponible',desc:'Los estudios en humanos no justifican generalizar resultados de rejuvenecimiento a todas las intervenciones.',href:SRC.nad,tone:'peach',tag:'04 / REVISIÓN'}
];
window.BR_REVIEW_SLOTS = [
 {city:'Santiago Centro',region:'Santiago',type:'Experiencia de lectura validada por la comunidad.'},
 {city:'Providencia',region:'Santiago',type:'Contenidos claros compartidos por la comunidad.'},
 {city:'Las Condes',region:'Santiago',type:'Soporte de la plataforma para la comunidad.'},
 {city:'Ñuñoa',region:'Santiago',type:'Proceso de compra de ebooks digitales por la comunidad.'},
 {city:'Valparaíso',region:'Regiones',type:'Formato digital disponible para la comunidad.'},
 {city:'La Serena',region:'Regiones',type:'Biblioteca educativa disponible para la comunidad.'}
];
