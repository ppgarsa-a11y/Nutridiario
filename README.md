# NutritionPeaks

Diario nutricional en español, beta 7.5. Aplicación web instalable en iPhone desde Safari (Compartir > Añadir a pantalla de inicio). Datos guardados localmente en el navegador; el catálogo local utiliza valores orientativos. La búsqueda externa consulta Open Food Facts; precisa conexión. La IA opcional usa Transformers.js y Swin Food-101 de ONNX Community. Descarga el modelo desde Hugging Face y el motor de jsDelivr. El reconocimiento funciona en el dispositivo y no calcula el peso. La búsqueda visual de fotos previas compara los colores de la miniatura. La sección de TrainingPeaks importa un resumen CSV con selección de columnas y genera una nota para copiar manualmente. No hay acceso directo a la API de TrainingPeaks. La importación de actividad admite TCX y CSV. El perfil es opcional. No introducir claves API en el navegador ni en este repositorio público.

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

## Versión 7.5 · Catálogo nutricional ampliado

21.273 fichas oficiales utilizables, por fuente (no son alimentos únicos; hay alternativas y variantes). Se incluyen solo fichas con energía, proteínas, grasas y una estimación utilizable de hidratos. Las fuentes permanecen independientes, consultables con filtro y sin clave API.

| Archivo de datos | Fuente y versión | Fichas | Licencia |
|---|---|---:|---|
| foods-foundation.json | USDA FoodData Central – Foundation Foods, 2026-10 | 201 | CC0 1.0 |
| foods-sr.json | USDA FoodData Central – SR Legacy, 2018-04 | 7.231 | CC0 1.0 |
| foods-fndds.json | USDA FoodData Central – FNDDS 2021–2023, 2024-10 | 5.431 | CC0 1.0 |
| foods-cofid.json | Public Health England, McCance and Widdowson’s CoFID 2021 | 2.636 | © Crown copyright 2021, OGL v3 |
| foods-cnf.json | Health Canada, Canadian Nutrient File 2026 | 5.774 | Open Government Licence – Canada |

USDA: U.S. Department of Agriculture, Agricultural Research Service, [FoodData Central](https://fdc.nal.usda.gov/download-datasets/), [CC0](https://fdc.nal.usda.gov/api-guide/). CoFID: [Public Health England, CoFID 2021](https://www.gov.uk/government/publications/composition-of-foods-integrated-dataset-cofid), [OGL v3](https://www.nationalarchives.gov.uk/doc/open-government-licence/version/3/). CNF: [Health Canada, Canadian Nutrient File 2026](https://open.canada.ca/data/en/dataset/1b6139bd-ed7e-4043-bc28-ff00e10f3109), [Open Government Licence – Canada](https://open.canada.ca/en/open-government-licence-canada).

La búsqueda es local, en español e inglés mediante glosario bilingüe y alias seleccionados; los nombres originales se conservan. Se presentan alternativas de preparación y origen sin fusionar perfiles nutricionales. La primera búsqueda carga los cinco extractos (~9 MB sin comprimir); el service worker guarda los conjuntos que se descargan correctamente para uso posterior sin conexión cuando hay espacio. El catálogo básico y los menús anteriores se conservan. El buscador prioriza fichas oficiales cuando hay coincidencias. Open Food Facts sigue separado: consulta explícita por texto (API v1 de búsqueda) o código (API v2, compatibilidad), sin copiar su base al repositorio, con atribución y licencia ODbL. Puede fallar por disponibilidad, CORS o límites; no se promete acceso a todos los productos. Los valores de vitaminas/minerales de OFF en g se convierten a mg/µg, solo si están presentes y son comparables.

Cada ficha declara la base de 100 g comestibles (o 100 ml, en las bebidas alcohólicas de CoFID); OFF exige contrastar la etiqueta. No se convierte g en ml por igualdad de cifras. Para USDA y CNF se estima HC disponibles como carbohidratos totales menos fibra; el valor total fuente se conserva y se omiten fichas sin fibra medible. Para CoFID se usa CHO/1,05 como aproximación general descrita en la guía CoFID; el equivalente original queda registrado. En preparaciones ricas en almidón la aproximación puede desviarse. Se mantienen las kcal publicadas (no se recalculan a partir de macros). El catálogo histórico y etiquetas pueden tener criterios de HC diferentes. No se mezclan equivalentes de actividad de vitamina A con equivalentes de retinol ni se inventan conversiones de formas de vitamina K. En CoFID, los azúcares conservan el equivalente de monosacáridos publicado. Las diferencias de metodología entre fuentes pueden afectar comparaciones.

Hasta 28 nutrientes adicionales por ficha (fibra, azúcares, saturadas, minerales y vitaminas). Se conserva cada nutriente disponible, incluidos ceros genuinos; las trazas sin cifra y valores ausentes se dejan en blanco. La suma diaria incluye cobertura por nutriente y marca subtotales incompletos. El diario existente no se altera retroactivamente; los registros históricos o de recetas básicas sin datos ampliados muestran ausencia. Se exportan nutrientes de la ración y procedencia en CSV. El usuario puede editar datos y la ficha queda marcada como corregida.

Las raciones en gramos provienen de medidas publicadas por USDA o CNF; son promedios, no estimaciones de una foto. Food-101 sigue siendo el clasificador local existente; los posibles resultados buscan en los cinco catálogos con el nombre en español y la etiqueta del modelo. La app no calcula gramos, ingredientes ocultos ni micronutrientes directamente de píxeles. Es posible registrar varios ingredientes de la misma foto, o una ficha del plato completo, sin añadir ambos simultáneamente. Se requiere confirmación de cantidad y ficha antes del guardado. No se ha reentrenado ni validado clínicamente el modelo. Nutrition5k (5.006 platos con masas) es una fuente potencial de entrenamiento/evaluación posterior, no se ha descargado ni integrado.

Otros repositorios revisados: BEDCA (condiciones de reutilización y autorización comercial; no se replica), Ciqual 2025 (licencia abierta; descarga oficial no disponible durante la revisión, servidor de datos en mantenimiento y Zenodo devolvió 403), Frida y Fineli (enlaces de referencia, pendientes de validar e incorporar sus descargas y condiciones exactas). No se atribuyen fichas locales a estos repositorios. No hay integración automática con TrainingPeaks todavía.

### Reproducir datos

Guardar archivos originales en downloads75/ y ejecutar `python build_food_catalogs.py` (requiere openpyxl para CoFID).
- sr.zip: https://fdc.nal.usda.gov/fdc-datasets/FoodData_Central_sr_legacy_food_json_2018-04.zip
- foundation.zip: https://fdc.nal.usda.gov/fdc-datasets/FoodData_Central_foundation_food_json_2026-10-29.zip
- fndds.zip: https://fdc.nal.usda.gov/fdc-datasets/FoodData_Central_survey_food_json_2024-10-31.zip
- cofid.xlsx: https://assets.publishing.service.gov.uk/media/60538b91e90e07527df82ae4/McCance_Widdowsons_Composition_of_Foods_Integrated_Dataset_2021..xlsx
- cnf.zip: https://open.canada.ca/data/dataset/1b6139bd-ed7e-4043-bc28-ff00e10f3109/resource/019f2a90-e3a9-489d-b6e1-f74f4ba1d006/download/cnf_fcen_all-files-data_2026.zip

El formato de filas de cada extracto es [id, nombre original, kcal, HC estimados, proteínas, grasas, nutrientes, raciones, método HC, HC original, unidad base]. La extracción se realizó el 23/12/2026. CoFID tiene al menos un código duplicado para dos alimentos distintos; se usa código más nombre original para mantener los registros separados.
