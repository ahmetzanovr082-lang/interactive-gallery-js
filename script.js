/* Функция срабатывает при наведении на картинку 
    previewPic — это объект (картинка), на которую навели
*/
function upDate(previewPic) {
    // 1. Проверяем в консоли, что событие сработало
    console.log("Событие наведения (Mouseover) сработало!");

    // 2. Выводим данные о картинке (alt и src)
    console.log("Текст (alt): " + previewPic.alt);
    console.log("Путь (src): " + previewPic.src);

    // 3. Меняем текст в блоке с id="image" на текст из атрибута alt
    document.getElementById('image').innerHTML = previewPic.alt;

    // 4. Меняем фоновое изображение (background-image) на src картинки
    document.getElementById('image').style.backgroundImage = "url('" + previewPic.src + "')";
}

/* Функция срабатывает, когда мышка уходит с картинки 
*/
function unDo() {
    // 1. Проверяем в консоли
    console.log("Мышка ушла (Mouseout), возвращаем всё назад");

    // 2. Возвращаем фоновое изображение к исходному (пустому) состоянию
    document.getElementById('image').style.backgroundImage = "url('')";

    // 3. Возвращаем исходный текст
    document.getElementById('image').innerHTML = "Наведите курсор на изображение ниже, чтобы отобразить его здесь";
}