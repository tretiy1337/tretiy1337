# Satisfying Generator

Браузерный генератор satisfying-анимаций и вертикальных видео. Работает на Canvas 2D без backend и сборки.

## Возможности

- Четыре режима: Ring Breaker, Ball Race, Rainbow Square и Draw Track.
- **Satisfying Script (SS) v1.0** — встроенный язык сценариев для настройки режима, физики, шариков, следов, палитры и текста.
- Редактор сценариев с выполнением и сообщениями об ошибках.
- Упругие столкновения без постепенного затухания скорости шарика.
- Радужный след и уменьшающийся квадрат.
- Настраиваемые палитры, фон, частицы, подписи сверху и снизу.
- Постоянно полупрозрачный водяной знак с адресом сайта и путём проекта. Его прозрачность не настраивается.
- Запись Canvas в WebM через MediaRecorder.

## Satisfying Script

Язык описан в [руководстве Satisfying Script](SCRIPT.md). Пример:

```ss
scene "My animation"
mode square
physics gravity=0.18 bounce=1 speed=7 spin=0.45
trail amount=85
style palette=neon background=#080a12
watermark opacity=0.12
text top="WATCH THIS" bottom="SATISFYING" size=34
```

## Запуск

Проект статический. Откройте index.html или опубликуйте папку через GitHub Pages.

Путь в репозитории: satisfying-generator/

Симуляция и запись выполняются локально в браузере. Серверный рендеринг не используется.
