# Audios del Caso 1 · qué grabar y cómo nombrarlo

Guarda los archivos en esta misma carpeta (`app/audio/`) con **exactamente** estos nombres. La app los usa solos; si falta alguno, usa la voz del teléfono (si es en español) o pide leer la declaración.

## Formato recomendado
- MP3, mono, 64 kbps (una declaración de 45 s pesa aprox. 0,35 MB).
- Sin música dentro de la voz (la música de fondo la pone la app y baja sola mientras habla).
- Mismo volumen en las 6 voces. Una voz distinta por personaje, en español latinoamericano neutro.
- Sin silencio largo al inicio ni al final.

## Declaraciones (texto exacto)

| Archivo | Personaje | Tono sugerido |
| --- | --- | --- |
| `c1-clara.mp3` | Clara Vidal, sobrina, 20 y tantos | Joven, tensa, a la defensiva |
| `c1-ernesto.mp3` | Ernesto Ruiz, socio, 50 y tantos | Grave, pausado, muy tranquilo |
| `c1-rosa.mp3` | Rosa Medina, ama de llaves, 60 | Cálida, precisa, un poco nerviosa al final |
| `c1-julian.mp3` | Julián Prado, médico | Seguro, profesional |
| `c1-clara2.mp3` | Clara Vidal (nueva declaración) | Rota, sincera, apurada |
| `c1-julian2.mp3` | Julián Prado (nueva declaración) | Breve, algo incómodo |

**c1-clara.mp3**
> Sí, discutí con mi tío en la cena, no lo voy a negar. Cosas de familia. Después del anuncio del brindis subí al baño de arriba; estuve ahí desde las 23:50 hasta casi las doce, me estaba arreglando. Bajé justo para el brindis. Mi tío estaba feliz. No entiendo nada.

**c1-ernesto.mp3**
> Aurelio era como un hermano para mí. Cuando anunció el brindis salí a la terraza a fumar un cigarrillo. Estuve ahí solo, desde las 23:50 hasta las 00:00, mirando el lago. Entré directo al salón para el brindis. Él tomó su copa de siempre, la grabada, y brindamos por cincuenta años de amistad.

**c1-rosa.mp3**
> Serví el champán a las 23:50 en la cocina: seis copas, la del señor en el centro, como siempre. Llevé la bandeja al salón y la dejé sobre la mesa de mármol a las 23:52. Ahí sonó el timbre de servicio: era el chico de la pastelería con la torta. Lo atendí en la puerta de servicio, firmé, acomodé la torta y volví al salón con ella a las 23:58. La bandeja estaba igual, nadie había tocado nada… o eso me pareció.

**c1-julian.mp3**
> Desde las 23:45 estuve en la biblioteca, conversando con Ernesto sobre la salud de Aurelio. Ernesto salió a las 23:53; dijo que iba a buscar el encendedor al abrigo. Volvió a las 23:57. Mientras tanto me quedé mirando el jardín por la ventana; a las 23:56 vi a Clara afuera, caminando con el teléfono pegado a la oreja. A las doce fuimos todos al salón.

**c1-clara2.mp3**
> Está bien: no estuve en el baño. Salí al jardín a llamar a mi abogado. En la cena mi tío me dijo que el lunes iba a hacer un cambio importante, y pensé que era en el testamento. Me asusté y le mentí a la policía porque sabía cómo iba a sonar. Pero estuve afuera todo el tiempo, del lado del lago, lejos del salón. Mi abogado puede confirmarlo.

**c1-julian2.mp3**
> Olvidé decirlo antes: mientras Ernesto estaba fuera, llamé desde el teléfono de la biblioteca a la guardia del hospital para preguntar por un paciente. Hablé unos cuatro minutos. No me moví de la ventana.

Importante: las declaraciones **no pueden cambiar ni una palabra** respecto al libro y a los documentos, porque las pistas se apoyan en esos datos (horas, copa grabada, encendedor, llamadas). Si la grabación cambia algo, avísame y lo ajusto en todo el caso.

## Audios de ambiente

| Archivo | Qué es | Duración | Notas |
| --- | --- | --- | --- |
| `ambiente-c1.mp3` | Música de fondo del caso | 2 a 3 min, que se repita sin corte | Instrumental, tensa, tipo misterio de época, sin voces ni percusión fuerte. En Suno: pide instrumental y revisa que la licencia comercial lo permita. |
| `tictac.mp3` | Tic-tac de reloj | 10 a 20 s, que se repita sin corte | Un reloj de pared o de mesa, seco y constante, un tic por segundo exacto. Sin música. Sin eco largo. |

Si no existen, la app usa un fondo y un tic-tac sintetizados (se escuchan más "de máquina").

## Cómo probarlos
1. Copia los archivos aquí.
2. Abre la consola, inicia el caso y toca "Escuchar" en cada declaración.
3. Ajusta volumen de música y de tic-tac en el engranaje (⚙).

## Música recibida (2026-11-28)
Seis pistas de aprox. 1 minuto, procesadas con `ffmpeg`: volumen parejo (aprox. −17 LUFS), fundido de 3 s entre el final y el inicio para que se repita sin corte, 112 kbps (aprox. 0,8 MB cada una).

| Caso | Archivo en la app | Pista original |
| --- | --- | --- |
| 1 | `ambiente-c1.mp3` | The Two-Note Loop |
| 2 | `ambiente-c2.mp3` | The Unresolved Texture |
| 3 | `ambiente-c3.mp3` | The Ticking Room |
| 4 | `ambiente-c4.mp3` | The Loop Begins |
| 5 | `ambiente-c5.mp3` | The Locked Room |
| 6 | `ambiente-c6.mp3` | Waiting in the Dark |

Asignadas en el orden en que llegaron. Para cambiar una, basta intercambiar los nombres de archivo. Falta comprobar la licencia comercial de la herramienta con que se crearon.

## Voces generadas (2026-11-28)
Las 6 declaraciones del Caso 1 se generaron con voces neuronales en español latino (Microsoft, vía `edge-tts`; script: `app/generar_voces.py`) y se normalizaron a mono, 64 kbps y −16 LUFS. Voces: Clara = es-MX Dalia, Ernesto = es-MX Jorge (más grave y lento), Rosa = es-CO Salomé, Julián = es-US Alonso.
- **Versión de trabajo.** Suenan mucho más naturales que la voz del teléfono, pero se nota que son sintéticas.
- **Licencia.** `edge-tts` usa un servicio pensado para el navegador Edge, no una API comercial. Para vender el juego conviene regenerarlas con un servicio de pago con licencia comercial, o reemplazarlas por grabaciones.
- Para cambiar una voz basta editar `VOCES` en `generar_voces.py` y volver a correrlo, o dejar tu propio mp3 con el mismo nombre.

## Decisión sobre licencias (2026-11-29)
La dueña mantiene las voces de edge-tts ya publicadas (asume el riesgo de licencia comercial) y declara que los efectos vienen de bibliotecas gratuitas libres de derechos. La música de fondo la entregó ella (Suno u otra): falta anotar su licencia.
