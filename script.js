
const menuButton = document.getElementById('menuButton');
const navigation = document.getElementById('navigation');

menuButton.addEventListener('click', () => {
    navigation.classList.toggle('open');

    menuButton.textContent = navigation.classList.contains('open')
        ? '×'
        : '☰';
});

navigation.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
        navigation.classList.remove('open');
        menuButton.textContent = '☰';
    });
});
