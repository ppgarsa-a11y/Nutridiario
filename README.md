# NutriDiario

Diario nutricional en español, beta 5.0. Aplicación web instalable en iPhone desde Safari (Compartir > Añadir a pantalla de inicio). Datos guardados localmente en el navegador; el catálogo local utiliza valores orientativos. La búsqueda externa consulta Open Food Facts; precisa conexión. La IA opcional usa Transformers.js y Swin Food-101 de ONNX Community. Descarga el modelo desde Hugging Face y el motor de jsDelivr. El reconocimiento funciona en el dispositivo y no calcula el peso. La búsqueda visual de fotos previas compara los colores de la miniatura. La sección de TrainingPeaks importa un resumen CSV con selección de columnas y genera una nota para copiar manualmente. No hay acceso directo a la API de TrainingPeaks. La importación de actividad admite TCX y CSV. El perfil es opcional. No introducir claves API en el navegador ni en este repositorio público.

## Publicación
En Settings > Pages, elegir Deploy from a branch, main, /(root) y Save. La aplicación no requiere compilación. Los datos del diario no se publican en GitHub. Exportar CSV para conservar una copia.

## Plan semanal
Elige un alias y una preferencia alimentaria en Perfiles. Cada perfil utiliza sus propias claves locales. No hay cuentas autenticadas ni sincronización entre dispositivos. No uses este almacenamiento compartido para información confidencial de deportistas. El plan se calcula en el navegador cuando se abre el domingo o al volver después. Admite copias ICS con eventos individuales y permite corregir las sesiones antes de importarlas. No sigue enlaces de suscripción ni expande recurrencias. El menú es una propuesta por grupos de alimentos, sin cálculo de cantidades por receta. El filtro por palabras no gestiona alergias.
