# Источники изображений и Canvas

Галерея на главной странице использует изображения из публичной документации независимого разбора [Kolya080808/kriper2004-arg](https://github.com/Kolya080808/kriper2004-arg). Изображения загружаются с исходного репозитория, а не копируются в этот проект.

## Кадры основной цепочки

1. [Видео 1 — обложка «0 0»](https://github.com/Kolya080808/kriper2004-arg/blob/main/docs/images/01-lxy/01-title-cover.jpg)
2. [Видео 2 — вставка после инверсии цветов](https://github.com/Kolya080808/kriper2004-arg/blob/main/docs/images/02-flags/04-insert-frame-inverted.png)
3. [Видео 3 — график двухтоновой Морзе](https://github.com/Kolya080808/kriper2004-arg/blob/main/docs/images/03-morse/06-waveform-morse.png)
4. [Видео 4 — тепловая карта накопленной яркости](https://github.com/Kolya080808/kriper2004-arg/blob/main/docs/images/04-brightness/04-max-brightness-heatmap.png)
5. [Видео 5 — синий экран «ointofnoretur»](https://github.com/Kolya080808/kriper2004-arg/blob/main/docs/images/05-pointofnoreturn/01-frame-start.png)
6. [Видео 6 — аннотированный кадр №899](https://github.com/Kolya080808/kriper2004-arg/blob/main/docs/images/06-lastframe/10-annotated-lastframe.png)
7. [Видео 7 — финальная надпись «конец»](https://github.com/Kolya080808/kriper2004-arg/blob/main/docs/images/07-konec/12-final-frame-55s.png)

## Canvas watermark

Все семь изображений в галерее помечены атрибутом `data-canvas-watermark`. Скрипт в `index.html` получает исходное изображение, рисует его на HTML Canvas 2D и затем печатает в нижнем углу текст:

`tretiy1337.github.io`

Видимая версия галереи заменяется самим элементом `<canvas>`; надпись не является CSS-слоем или псевдоэлементом. Оригинальные файлы в исходном репозитории не изменяются.

## Обсуждение на Дваче

- Основная ветка: [«АРГ крипера 2004», /sn/894993](https://2ch.life/sn/res/894993.html).

## Примечание об источниках

Все подписи указывают источник изображений. Это иллюстрации из независимого разбора, не официальные исходники автора ARG. В галерею не включены скриншоты с ключами, паролями, токенами или другими данными доступа. Не открывай неизвестные файлы и не запускай вложенные скрипты из обсуждений.


## Аудио викторины

В ролике [«0 0»](https://youtu.be/LXYMa45krME) викторина расположена примерно на 1:41–1:49. В генераторе диапазон по умолчанию выставлен на 101–109 секунд.

Сам аудиофрагмент не включён в репозиторий: для его извлечения выбери исходный MP4/WebM или отдельный аудиофайл в `generator.html`. Дорожка извлекается локально в браузере и добавляется к экспортируемому видео. Никакой исходный файл не загружается на сервер автоматически.

## Видеодвижок

Генератор использует `../video-recording-engine.js`, повторно использованный из [Watermark Studio](https://github.com/tretiy1337/Watermark-Studio). Подробности и MIT-уведомление: [VIDEO-ENGINE-NOTICE.md](../VIDEO-ENGINE-NOTICE.md).

MP4 доступен, когда браузер поддерживает соответствующий MediaRecorder MIME type. Для других браузеров добавлен экспорт WebM.


## Шрифт текстовых экранов

Встроенный шрифт: **Suhgung 16 Bold** от Monad ABXY / The Batang. Он выбран как близкий по форме пиксельный serif с полной кириллицей, включая строчные буквы.

- Исходный репозиторий автора: https://github.com/MonadABXY/suhgung-font
- Страница проекта: https://monadabxy.com/fonts/suhgung/
- Файл шрифта: `fonts/Suhgung16-Bold.woff2`
- Лицензия: SIL Open Font License 1.1; копия находится в `fonts/OFL-Suhgung.txt`.

Название исходного шрифта оригинального видео по одному кадру не подтверждено. Suhgung 16 Bold используется как близкий лицензированный вариант, а не как утверждение об оригинальном названии.
