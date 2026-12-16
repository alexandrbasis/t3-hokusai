<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/images/cover-night.png">
  <img width="100%" src="docs/images/cover-day.png" alt="Hokusai для T3 Code. Волна, Фудзи и парусник.">
</picture>

<p align="center">
  <a href="https://github.com/alexandrbasis/t3-hokusai/releases/latest/download/hokusai-wave.json"><b>Скачать Hokusai Wave</b></a>
  &nbsp; · &nbsp;
  <a href="https://github.com/alexandrbasis/t3-hokusai/releases/latest/download/hokusai-themes.zip">Все пять тем · ZIP</a>
  &nbsp; · &nbsp;
  <a href="README.md">English</a>
</p>

Когда агент начинает работать, над волной пролетают журавли, а по заливу идёт парусник. Когда агент заканчивает работу или ждёт вашего ответа, пейзаж замирает.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/images/studio-night.png">
  <img width="100%" src="docs/images/studio-day.png" alt="Пример окна T3 Code с бумажной боковой панелью, деревом и полем ввода цвета индиго.">
</picture>

<p align="center">
  <a href="docs/images/studio-day.png">Волна днём</a> &nbsp; · &nbsp;
  <a href="docs/images/studio-night.png">Осень ночью</a>
</p>

<details>
<summary>Посмотреть анимацию весеннего пейзажа</summary>
<br>
<img src="docs/images/motion.gif" width="100%" alt="Журавли пролетают мимо сакуры, лепестки падают на волны.">
</details>

## Установка

1. Скачайте [Hokusai Wave](https://github.com/alexandrbasis/t3-hokusai/releases/latest/download/hokusai-wave.json) или распакуйте [набор из пяти тем](https://github.com/alexandrbasis/t3-hokusai/releases/latest/download/hokusai-themes.zip).
2. В T3 Code откройте `Settings → Appearance → Add theme`.
3. Перетащите JSON в окно импорта. Если откроется предпросмотр, нажмите `Add theme`. Если добавили несколько тем, выберите одну в `Appearance`.

В каждом JSON уже есть рисунок, светлая и тёмная палитры. T3 рисует пейзаж с помощью CSS и SVG. Теме не нужен доступ к сети.

## Четыре сезона

Hokusai Wave начинается с весны. Пока агент работает, примерно каждые две минуты меняется сезон. Полный круг занимает восемь минут. Если хотите оставить один сезон, нажмите на его название и скачайте файл.

<table>
  <tr>
    <td width="50%" align="center">
      <a href="docs/images/spring.png"><img src="docs/images/spring.png" width="100%" alt="Цветущая сакура и розовые лепестки"></a><br>
      <a href="https://github.com/alexandrbasis/t3-hokusai/releases/latest/download/hokusai-spring.json"><b>Hokusai Spring</b></a><br>
      <sub>Цветущая сакура и розовые лепестки</sub>
    </td>
    <td width="50%" align="center">
      <a href="docs/images/summer.png"><img src="docs/images/summer.png" width="100%" alt="Летний дождь над заливом"></a><br>
      <a href="https://github.com/alexandrbasis/t3-hokusai/releases/latest/download/hokusai-summer.json"><b>Hokusai Summer</b></a><br>
      <sub>Летний дождь над заливом</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" align="center">
      <a href="docs/images/autumn.png"><img src="docs/images/autumn.png" width="100%" alt="Красные клёны на закате"></a><br>
      <a href="https://github.com/alexandrbasis/t3-hokusai/releases/latest/download/hokusai-autumn.json"><b>Hokusai Autumn</b></a><br>
      <sub>Красные клёны на закате</sub>
    </td>
    <td width="50%" align="center">
      <a href="docs/images/winter.png"><img src="docs/images/winter.png" width="100%" alt="Снег в лунном свете"></a><br>
      <a href="https://github.com/alexandrbasis/t3-hokusai/releases/latest/download/hokusai-winter.json"><b>Hokusai Winter</b></a><br>
      <sub>Снег в лунном свете</sub>
    </td>
  </tr>
</table>

## Детали оформления

Из бумажной боковой панели растёт дерево. У проектов появились маленькие печати, а на кнопке отправки сидит бумажный журавлик. На шкалах расхода лодка показывает, сколько лимита уже потрачено. Она движется вправо, даже когда T3 показывает остаток.

Чтобы пейзаж оставался неподвижным и во время работы агента, включите «Уменьшение движения» в настройках системы.

Темы проверены с T3 Code Beta 0.1.16 на macOS. На снимках показаны вымышленные проекты. Если в новой версии T3 изменится разметка кнопок, часть значков и анимаций может перестать работать.

<details>
<summary>Как собрать JSON из исходников</summary>

Понадобится Node.js версии 22.18 или новее. Выполните команды в корне репозитория.

```sh
npm ci --ignore-scripts
npm run build
npm test
```

Цвета заданы в [палитрах](src/palette.json), сезоны в [рисунке](src/art.ts), а оформление интерфейса в [стилях](src/css). Сборка записывает пять файлов в [themes](themes). Тест сравнивает их с повторной сборкой и проверяет размер CSS, встроенные изображения и условия запуска анимаций.

</details>

---

На создание темы вдохновила гравюра Кацусики Хокусая «Большая волна в Канагаве». Морской пейзаж и базовая палитра взяты из мода Hokusai Wave 0.3.1 для Claude Code. Для T3 к ним добавились смена сезонов, оформление интерфейса и управление анимацией.
