import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

@Schema({ timestamps: true })
export class Vault extends Document {
  @Prop({ type: Types.ObjectId, ref: 'User', required: true })
  userId: Types.ObjectId;

  @Prop({ required: true, enum: ['password', 'photo', 'video'] })
  category: string;

  @Prop({ required: true })
  title: string;

  @Prop({ required: true })
  encryptedData: string;

  @Prop()
  description?: string;
}

export const VaultSchema = SchemaFactory.createForClass(Vault);