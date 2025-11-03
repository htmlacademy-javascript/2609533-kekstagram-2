const MESSAGES = [
  'Всё отлично!',
  'В целом всё неплохо. Но не всё.',
  'Когда вы делаете фотографию, хорошо бы убирать палец из кадра. В конце концов это просто непрофессионально.',
  'Моя бабушка случайно чихнула с фотоаппаратом в руках и у неё получилась фотография лучше.',
  'Я поскользнулся на банановой кожуре и уронил фотоаппарат на кота и у меня получилась фотография лучше.',
  'Лица у людей на фотке перекошены, как будто их избивают. Как можно было поймать такой неудачный момент?!'
];

const NAMES = [
  'Айно', 'Ээро', 'Сату', 'Мика', 'Кайса', 'Яри', 'Лииса', 'Тапио'
];

const DESCRIPTIONS = [
  'Закат над морем', 'Лесная тропинка', 'Город ночью', 'Весёлый кот', 'Горы летом'
];

const getRandomInt = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;
const getRandomElement = (array) => array[getRandomInt(0, array.length - 1)];

class Comment {
  constructor(id) {
    this.id = id;
    this.avatar = `img/avatar-${getRandomInt(1, 6)}.svg`;
    this.message = this.generateMessage();
    this.name = getRandomElement(NAMES);
  }

  generateMessage() {
    const count = getRandomInt(1, 2);
    const sentences = [];
    for (let i = 0; i < count; i++) {
      sentences.push(getRandomElement(MESSAGES));
    }
    return sentences.join(' ');
  }
}

class Photo {
  constructor(id) {
    this.id = id;
    this.url = `photos/${id}.jpg`;
    this.description = getRandomElement(DESCRIPTIONS);
    this.likes = getRandomInt(15, 200);
    this.comments = this.generateComments();
  }

  generateComments() {
    const count = getRandomInt(0, 30);
    const comments = [];
    const usedIds = new Set();

    for (let i = 0; i < count; i++) {
      let id;
      do {
        id = getRandomInt(10000, 99999);
      } while (usedIds.has(id));
      usedIds.add(id);

      comments.push(new Comment(id));
    }

    return comments;
  }
}

class PhotoGenerator {
  constructor(count = 25) {
    this.count = count;
    this.photos = [];
  }

  generate() {
    for (let i = 1; i <= this.count; i++) {
      this.photos.push(new Photo(i));
    }
    return this.photos;
  }
}

const photoDescriptions = new PhotoGenerator().generate();
window.photoDescriptions = photoDescriptions;

