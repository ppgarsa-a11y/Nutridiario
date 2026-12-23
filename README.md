# NutritionPeaks

Diario nutricional en español, beta 7.4. Aplicación web instalable en iPhone desde Safari (Compartir > Añadir a pantalla de inicio). Datos guardados localmente en el navegador; el catálogo local utiliza valores orientativos. La búsqueda externa consulta Open Food Facts; precisa conexión. La IA opcional usa Transformers.js y Swin Food-101 de ONNX Community. Descarga el modelo desde Hugging Face y el motor de jsDelivr. El reconocimiento funciona en el dispositivo y no calcula el peso. La búsqueda visual de fotos previas compara los colores de la miniatura. La sección de TrainingPeaks importa un resumen CSV con selección de columnas y genera una nota para copiar manualmente. No hay acceso directo a la API de TrainingPeaks. La importación de actividad admite TCX y CSV. El perfil es opcional. No introducir claves API en el navegador ni en este repositorio público.

## Publicación
En Settings > Pages, elegir Deploy from a branch, main, /(root) y Save. La aplicación no requiere compilación. Los datos del diario no se publican en GitHub. Exportar CSV para conservar una copia.

## Plan semanal
Elige un alias y una preferencia alimentaria en Perfiles. Cada perfil utiliza sus propias claves locales. No hay cuentas autenticadas ni sincronización entre dispositivos. No uses este almacenamiento compartido para información confidencial de deportistas. El plan se calcula en el navegador cuando se abre el domingo o al volver después. Admite copias ICS con eventos individuales y permite corregir las sesiones antes de importarlas. No sigue enlaces de suscripción ni expande recurrencias. El menú utiliza recetas cuantificadas y editables por ingrediente. Las raciones son orientativas. El filtro por palabras no gestiona alergias.

## Versión 6.0
Calendario de kcal previstas y registradas. El plan, el balance y la compra usan los mismos ingredientes. Los cambios en el menú no modifican el diario. Las tomas opcionales requieren activación explícita. Los pesos de compra corresponden al estado indicado en el catálogo, en seco o cocido. Los ingredientes marcados en la lista vuelven a quedar pendientes si cambia la cantidad. Los objetivos diarios son independientes de las sumas del menú.

Para probar sin escribir en el almacenamiento del diario, abre la página con ?demo=1. Los registros de la demo son ficticios y se descartan al recargar.

## Versión 7.0
Resistencia reúne el panel local de perfiles, los ensayos digestivos y una simulación independiente de competición con reparto uniforme de tomas. La referencia elegida limita la progresión sugerida. El semáforo compara exclusivamente días confirmados con gasto total introducido. Tres días consecutivos por debajo del gasto activan la revisión como criterio de la app sin validez diagnóstica. No mide la disponibilidad energética. La simulación se exporta por separado del diario. Los perfiles permanecen en el dispositivo y no hay sincronización remota.

## Versión 7.1
Reparto estable por defecto y simulaciones por disciplina. En segmentos de 120–179 minutos se permiten dos tramos y desde 180 minutos, tres. Pasos de 5 g/h desde o hasta el máximo probado, con ajuste si la cifra es pequeña. El total varía. Son decisiones de diseño para ensayar, sin evidencia de superioridad. Se mantiene la pauta estable si el último ensayo reciente indica molestias. La estrategia se guarda en el dispositivo y se exporta con minutos acumulados.
- https://pubmed.ncbi.nlm.nih.gov/41468185/
- https://pmc.ncbi.nlm.nih.gov/articles/PMC11911277/

## Versión 7.2
Pantalla inicial centrada en los macros diarios, cuatro comidas compactas y tres momentos del entrenamiento. Cada registro pertenece a un grupo y suma al total una sola vez. Las tomas vinculadas a un entrenamiento aparecen en Antes, Durante o Después; los registros históricos marcados durante el ejercicio conservan ese vínculo. Todos los grupos permiten consultar los alimentos registrados y añadir por búsqueda, foto, código de barras o voz. Buscar actualización (Datos y privacidad) recarga la aplicación sin borrar los datos locales.

## Versión 7.3
Asistente inicial de tres pasos: datos físicos opcionales, alimentación y entrenamientos. Elige una semana habitual con varias sesiones por día o importa un archivo ICS de TrainingPeaks, revisando los eventos antes de guardar. La semana habitual se repite y las sesiones fechadas guardadas expresamente tienen prioridad. El menú se genera tras configurar las preferencias y se actualiza al cambiar las sesiones. Las propuestas no se registran como ingesta. Los perfiles existentes pueden usar Configurar mi plan. La sincronización directa de TrainingPeaks requiere aprobación como desarrollador: https://api.trainingpeaks.com/request-access. No se piden contraseñas ni enlaces privados.

## Versión 7.4
Cada sesión admite gasto previsto en kcal. Se suma por día sin alterar el gasto real ni los objetivos. La importación de planificación acepta ICS, CSV y JSON: solo se conservan fecha, hora, deporte, duración, intensidad indicada y kcal previstas; no datos realizados, potencia, frecuencia cardiaca, ni rutas. JSON de Partner API: CaloriesPlanned (kcal), WorkoutDay, StartTimePlanned, TotalTimePlanned (horas), WorkoutType. CSV: cabeceras explícitas de kcal previstas; no se interpreta Calories ni EnergyPlanned como kcal previstas. El calendario ICS puede carecer de kcal; se completan en revisión. La API y sus campos Premium requieren aprobación. No hay sincronización automática ni conexión por contraseña. Las kcal previstas ajustan de forma orientativa ejemplos de raciones, no objetivos de energía o de hidratos. Las referencias pre/durante/post dependen de la actividad, duración, carga y tolerancia.
