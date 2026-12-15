import { Injectable } from '@angular/core';
import { IMessage } from './app/interfaces/Message';
import { MessageType } from './enums/MessageType';

@Injectable({
  providedIn: 'root',
})
export class MessagingServiceService {
  
  messages: IMessage[] = [];

  closeMessage(id: number): void {
    this.messages = this.messages.filter(message => message.id !== id);
  }
  
  addMessage(message: IMessage): void {
  const newMessage: IMessage = {
    ...message,
    id: Date.now()
  };

  this.messages.unshift(newMessage);

  setTimeout(() => {
    this.closeMessage(newMessage.id);
  }, 5000);
  }
  
}

 