import { MessageType } from '../../enums/MessageType';

export interface IMessage {
  id: number;
  Content: string;
  type: MessageType;
}