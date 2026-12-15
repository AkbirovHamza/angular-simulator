import { Component, inject } from '@angular/core';
import './training';
import { Color } from '../enums/Color';
import { Collection } from '../collection';
import { FormsModule } from '@angular/forms';
import { DatePipe, NgTemplateOutlet } from '@angular/common';
import { MessagingServiceService } from '../messaging-service.service';
import { StorageServiceService } from './storage-service.service';
import { MessageType } from '../enums/MessageType';
import { IMessage } from './interfaces/Message';

interface IFeature {
  Image: string;
  title: string;
  description: string;
}

interface IDirection {
  Image: string;
  rating: string;
  price: number;
  title: string;
  description: string;
  description2: string;
  description3: string;
}

interface ITravels {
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

  // Сервисы
  private storageService: StorageServiceService = inject(StorageServiceService);
  private messagingService: MessagingServiceService = inject(MessagingServiceService);

  // Публичные свойства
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

  Message: IMessage[] = [
    {
      id: 1,
      Content: 'Направления получены',
      type: MessageType.SUCCESS
    },
    {
      id: 2,
      Content: 'Стоимость отправлена на почту',
      type: MessageType.INFO
    },
    {
      id: 3,
      Content: 'Программа недоступна',
      type: MessageType.WARN
    },
    {
      id: 4,
      Content: 'Материалы недоступны',
      type: MessageType.ERROR
    }
  ];

  IFeature: IFeature[] = [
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

  IDirection: IDirection[] = [
    {
      Image: 'imageSeaInMountains',
      rating: '4.9',
      price: 480,
      title: 'Опытный гид',
      description: 'Озеро возле гор',
      description2: 'романтическое приключение',
      description3: 'для тех, кто заботится о себе'
    },
    {
      Image: 'imageSnowyMountains',
      rating: '4.5',
      price: 500,
      title: 'Безопасный поход',
      description: 'Ночь в горах',
      description2: 'в компании друзей',
      description3: 'для тех, кто забоится о себе'
    },
    {
      Image: 'imageOfStoneRock',
      rating: '5.0',
      price: 230,
      title: 'Лояльные цены',
      description: 'Растяжка в горах',
      description2: 'для тех, кто заботится о себе',
      description3: 'в компании друзей'
    }
  ];

  ITravels: ITravels[] = [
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

  // Конструктор
  constructor() {
    this.saveLastVisit();
    this.saveQuantityVisits();

    const timeoutId: ReturnType<typeof setTimeout> = setTimeout(() => {
      this.isLoading = false;
    }, 100);

    const intervalId: ReturnType<typeof setInterval> = setInterval(() => {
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

  // Публичные методы
  saveLastVisit(): void {
    this.storageService.setItem('lastVisit', new Date().toISOString());
  }

  saveQuantityVisits(): void {
    const visits: number = this.storageService.getItem<number>('visits') ?? 0;
    this.storageService.setItem('visits', visits + 1);
  }

  showTest(): void {
    console.log(this.messagingService.messages);
  }

  getMessageTitle(type: MessageType): string {
    switch (type) {
      case MessageType.SUCCESS:
        return 'Success';

      case MessageType.INFO:
        return 'Info';

      case MessageType.WARN:
        return 'Warn';

      case MessageType.ERROR:
        return 'Error';

      default:
        return 'Message';
    }
  }

  get messages(): IMessage[] {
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
 