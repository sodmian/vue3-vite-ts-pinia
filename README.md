## Установка

- Установите зависимости:

  ```bash
  npm install
  ```

## Конфигурация окружения

Перед запуском приложения, создайте файл `.env` в корне проекта и добавьте следующие переменные окружения:

```env
VITE_APP_LANG=ru
VITE_APP_TITLE=ArcaneGaming
VITE_PHONE_AUTH_API_URL=https://api.kod.mobi/api/v1/message/
VITE_PHONE_AUTH_API_KEY=09459085-5327-4ae9-85a8-214b7755fc2a
```

## Скрипты

- Запуск в режиме разработки:

  ```bash
  npm run dev
  ```

- Сборка проекта:

  ```bash
  npm run build
  ```

- Предварительный просмотр собранного проекта:

  ```bash
  npm run preview
  ```

- Проверка кода с помощью ESLint:

  ```bash
  npm run lint
  ```

- Запуск юнит-тестов:

  ```bash
  npm run test:unit
  ```

## Зависимости

### Основные зависимости

- `ant-design-vue`: UI библиотека
- `axios`: HTTP клиент
- `maska`: Маски для ввода
- `pinia`: Состояние управления
- `vue`: Основной фреймворк
- `vue-i18n`: Поддержка многоязычности
- `vue-router`: Маршрутизация

### Зависимости для разработки

- `eslint`: Линтер для JavaScript
- `jest`: Тестирование
- `typescript`: Поддержка TypeScript
- `vite`: Инструмент сборки
