'use strict';

/*1.Створити сторінку, що показує нумерований список пісень:*/

const playList = [
  {
    author: 'LED ZEPPELIN',
    song: 'STAIRWAY TO HEAVEN',
    url: 'https://youtu.be/QkF3oxziUI4?si=NuKVLRALqtKzD1jp'
  },
  {
    author: 'QUEEN',
    song: 'BOHEMIAN RHAPSODY',
    url: 'https://youtu.be/fJ9rUzIMcZQ'
  },
  {
    author: 'METALLICA',
    song: 'ENTER SANDMAN',
    url: 'https://youtu.be/CD-E-LDc384'
  },
  {
    author: 'C.C. CATCH',
    song: 'Strangers By Night',
    url: 'https://youtu.be/RZfPLT5m1xc?si=08BUx9UJZTBU9-ni'
  },
  {
    author: 'Alphaville',
    song: 'Forever Young',
    url: 'https://youtu.be/YHRvDo8rUoQ?si=5zpee6l13LRa7PpS'
  },
  {
    author: 'Scorpions',
    song: 'Wind Of Change',
    url: 'https://youtu.be/n4RjJKxsamQ?si=jBRLzSUWnps2Oopv'
  },
  {
    author: 'Sting',
    song: 'Englishman In New York',
    url: 'https://youtu.be/d27gTrPPAyk?si=BNA0ZBv5RAe9XUa4'
  }
];

const createPlaylist = () => {
  const heading = document.createElement('h2');
  const container = document.querySelector('.container');
  heading.textContent = 'Playlist';
  const list = document.createElement('ol');

  playList.forEach((item) => {
    const listItem = document.createElement('li');
    listItem.classList.add('song');
    listItem.innerHTML = `Автор: ${item.author.toUpperCase()}, композиція: ${item.song.toUpperCase()}.`;
    const playButton = document.createElement('button');
    playButton.textContent = 'Play on YouTube';
    playButton.style.marginLeft = '20px';
    playButton.addEventListener('click', () => {
      window.open(item.url, '_blank');
    });

    listItem.append(playButton);
    list.append(listItem);
  });

  container.append(heading, list);
};

createPlaylist();

/*2.Створити HTML-сторінку з кнопкою "Відкрити" і модальним вікном. На модальном вікні повинен бути текст і кнопка "Закрити". Спочатку модальне вікно не відображається. При кліку на кнопку "Відкрити" з'являється модальне вікно, на кнопку "Закрити" — зникає.
 */

const modal__bg = document.querySelector('.modal__bg');
const btn = document.querySelector('.btn');

const createModal = () => {
  const modal = document.createElement('div');
  const closeBtn = document.createElement('button');
  closeBtn.classList.add('close-btn');
  closeBtn.textContent = 'Close';
  modal.classList.add('modal');
  modal.append(closeBtn);
  modal__bg.append(modal);
  modal__bg.classList.add('active');
  closeBtn.addEventListener('click', () => {
    modal__bg.classList.remove('active');
  });
};

btn.addEventListener('click', createModal);

// 3.Створити HTML-сторінку зі світлофором і кнопкою, яка перемикає світлофор на наступний колір.

const gameBtn = document.querySelector('.game');

const trafficLight = () => {
  const trafficDiv = document.createElement('div');
  const container = document.querySelector('.container');

  const colors = ['red', 'yellow', 'green'];
  colors.forEach((color, ind) => {
    const button = document.createElement('button');
    button.classList.add('traffic-btn');
    button.style.backgroundColor = color;
    trafficDiv.append(button);
  });
  const manageBtn = document.createElement('button');
  manageBtn.classList.add('manage-btn');
  manageBtn.innerText = 'change color';
  const exitBtn = document.createElement('button');
  exitBtn.classList.add('exit-btn');
  exitBtn.innerText = 'exit';
  trafficDiv.append(manageBtn, exitBtn);
  trafficDiv.classList.add('traffic');
  container.append(trafficDiv);

  let i = 0;
  manageBtn.addEventListener('click', () => {
    const buttons = trafficDiv.querySelectorAll('.traffic-btn');
    buttons.forEach((btn) => (btn.style.backgroundColor = 'transparent'));
    buttons[i % 3].style.backgroundColor = colors[i % 3];
    i++;
  });

  exitBtn.addEventListener('click', () => {
    trafficDiv.style.display = 'none';
  });
};

gameBtn.addEventListener('click', trafficLight);
