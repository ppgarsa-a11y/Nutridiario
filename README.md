# NutriDiario

Diario nutricional en español, beta 4.1. Aplicación web instalable en iPhone desde Safari (Compartir > Añadir a pantalla de inicio). Datos guardados localmente en el navegador; el catálogo local utiliza valores orientativos. La búsqueda externa consulta Open Food Facts; precisa conexión. La IA opcional usa Transformers.js y Swin Food-101 de ONNX Community. Descarga el modelo desde Hugging Face y el motor de jsDelivr. El reconocimiento funciona en el dispositivo y no calcula el peso. La búsqueda visual de fotos previas compara los colores de la miniatura. La sección de TrainingPeaks importa un resumen CSV con selección de columnas y genera una nota para copiar manualmente. No hay acceso directo a la API de TrainingPeaks. La importación de actividad admite TCX y CSV. El perfil es opcional. No introducir claves API en el navegador ni en este repositorio público.

## Publicación
En Settings > Pages, elegir Deploy from a branch, main, /(root) y Save. La aplicación no requiere compilación. Los datos del diario no se publican en GitHub. Exportar CSV para conservar una copia.
