import { MessageType } from '../../enums/MessageType';

export interface Message {
  id: number;
  Content: string;
  type: MessageType;
}