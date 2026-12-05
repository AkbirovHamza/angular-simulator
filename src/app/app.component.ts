import { Component, inject } from '@angular/core';
import './training';
import { Color } from '../enums/Color';
import { Collection } from '../collection';
import { FormsModule } from '@angular/forms';
import { DatePipe, NgTemplateOutlet } from '@angular/common';
import { MessagingServiceService } from '../messaging-service.service';
import { StorageServiceService } from './storage-service.service';
import { MessageType } from '../enums/MessageType';
import { Message } from './interfaces/Message';

interface Feature {
  Image: string;
  title: string;
  description: string;
}

interface direction {
  Image: string;
  Image2: string;
  Image3: string;

  title: string;
  title2: string;
  title3: string;

  description: string;
  description2: string;
  description3: string;
}

interface travels {
  Image: string;
  title: string;
  description: string;
  date: string;
  link: string;
}



@Component({
  selector: 'app-root',
  imports: [FormsModule, DatePipe, NgTemplateOutlet],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {

  private storageService = inject(StorageServiceService);

  saveLastVisit(): void {
  this.storageService.setItem('lastVisit', new Date().toISOString());
  }

  saveQuantityVisits(): void {
  const visits = this.storageService.getItem<number>('visits') ?? 0;

  this.storageService.setItem('visits', visits + 1);
  }

  private messagingService = inject(MessagingServiceService);

  showTest(): void {
  console.log(this.messagingService.messages);
  } 

  getMessageTitle(type: MessageType): string {
  switch (type) {
    case MessageType.Success:
      return 'Success';

    case MessageType.Info:
      return 'Info';

    case MessageType.Warn:
      return 'Warn';

    case MessageType.Error:
      return 'Error';
  }
  }

  get messages(): Message[] {
  return this.messagingService.messages;
  }

  closeMessage(id: number): void {
  this.messagingService.closeMessage(id);
  }

 showSuccess(): void {
  this.messagingService.addMessage(this.Message[0]);
  }

  showInfo(): void {
    this.messagingService.addMessage(this.Message[1]);
  }

  showWarn(): void {
    this.messagingService.addMessage(this.Message[2]);
  }

  showError(): void {
    this.messagingService.addMessage(this.Message[3]);
  }




  logoName: string = 'РУМТИБЕТ';
  location: string = '';
  date: string = '';
  participants: string = '';
  currentDate: Date = new Date();
  isDateVisible: boolean = false;
  counter: number = 0;
  isCounterVisible: boolean = false;
  userText: string = '';
  isLoading: boolean = true;

  Message: Message[] = [
  {
    id: 1,
    Content: 'Направления получены',
    type: MessageType.Success
  },
  {
    id: 2,
    Content: 'Стоимость отправлена на почту',
    type: MessageType.Info
  },
  {
    id: 3,
    Content: 'Программа недоступна',
    type: MessageType.Warn
  },
  {
    id: 4,
    Content: 'Материалы недоступны',
    type: MessageType.Error
  }
  ];



  features: Feature[] = [
  {
    Image: 'peopleImage-icon',
    title: 'Опытный гид',
    description: `Для современного мира базовый вектор развития предполагает
  независимые способы реализации соответствующих условий активизации.`,
  },
  {
    Image: 'supportImage-icon',
    title: 'Безопасный поход',
    description: `Для современного мира базовый вектор развития предполагает
  независимые способы реализации соответствующих условий активизации.`
  },
  {
    Image: 'pricesImage-icon',
    title: 'Лояльные цены',
    description: `Для современного мира базовый вектор развития предполагает
  независимые способы реализации соответствующих условий активизации.`
  }
  ];

directions: direction[] = [
  {
    Image: 'imageSeaInMountains',
    Image2: 'raitingImage-icon',
    Image3: 'priceBlure-icon',
    title: 'Опытный гид',
    title2: 'Рейтинг 4.9',
    title3: 'Цена 480',
    description: `Озеро возле гор`,
    description2: `романтическое приключение`,
    description3: `для тех, кто забоится о себе`
  },
  {
    Image: 'imageSnowyMountains',
    Image2: 'raitingImage-icon2',
    Image3: 'priceBlure-icon2',
    title: 'Безопасный поход',
    title2: 'Рейтинг 4.5',
    title3: 'Цена 500',
    description: `Ночь в горах`,
    description2: `в компании друзей`,  
    description3: `для тех, кто забоится о себе`
  },
  {
    Image: 'imageOfStoneRock',
    Image2: 'raitingImage-icon3',
    Image3: 'priceBlure-icon3',
    title: 'Лояльные цены',
    title2: 'Рейтинг 5',
    title3: 'Цена 230',
    description: `Растяжка в горах`,
    description2: `для тех, кто забоится о себе`,  
    description3: `в компании друзей`
  }
];

travels: travels[] = [
  {
    Image: 'italia-Image',
    title: 'Красивая Италия, какая она в реальности?',
    description: `Для современного мира базовый вектор
      развития предполагает независимые
      способы реализации соответствующих
      условий активизации.`,
    date: '01/04/2023',
    link: 'читать статью'
  },
  {
    Image: 'plane-image',
    title: 'Долой сомнения! Весь мир открыт для вас!',
    description: `Для современного мира базовый вектор
    развития предполагает независимые
    способы реализации соответствующих
    условий активизации ... независимые
    способы реализации соответствующих....`,
    date: '01/04/2023',
    link: 'читать статью'
  },
  {
    Image: 'preparationForTrip-image',
    title: 'Как подготовиться к путешествию в одиночку?',
    description: `Для современного мира базовый вектор развития предполагает.`,
    date: '01/04/2023',
    link: 'читать статью'
  },
  {
    Image: 'india-image',
    title: 'Индия ... летим?',
    description: `Для современного мира базовый.`,
    date: '01/04/2023',
    link: 'читать статью'
  }
  ];


  constructor() {
    this.saveLastVisit();
    this.saveQuantityVisits(); 

  setTimeout(() => {
  this.isLoading = false;
  }, 100);

    setInterval(() => {
      this.currentDate = new Date();
    }, 1000);

    // Первый источник данных  
    const products: Collection<string> = new Collection<string>([
      'Ноутбук',
      'Мышь',
      'Клавиатура'
    ]);

    // Второй источник данных  
    const prices: Collection<number> = new Collection<number>([
      75000,
      1500,
      4000
    ]);
  }
  // - конструктор

  isPrimaryColor(color: Color): boolean {
    return [
      Color.RED,
      Color.GREEN,
      Color.BLUE
    ].includes(color);
  }


  showDate(): void {
  this.isDateVisible = !this.isDateVisible;
  }  
  showCounter(): void {
  this.isCounterVisible = !this.isCounterVisible;
  }
  increaseCounter(): void {
    this.counter++;
  }
  decreaseCounter(): void {
    this.counter--;
  }
}



 