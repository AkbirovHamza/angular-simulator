import { Injectable } from '@angular/core';
import { Message } from './app/interfaces/Message';
import { MessageType } from './enums/MessageType';

@Injectable({
  providedIn: 'root',
})
export class MessagingServiceService {
  
  messages: Message[] = [];

  closeMessage(id: number): void {
    this.messages = this.messages.filter(message => message.id !== id);
  }
  
  addMessage(message: Message): void {
  const newMessage: Message = {
    ...message,
    id: Date.now()
  };

  this.messages.unshift(newMessage);

  setTimeout(() => {
    this.closeMessage(newMessage.id);
  }, 5000);
  }
  
}

 