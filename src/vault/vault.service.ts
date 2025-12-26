import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import { Vault } from './schemas/vault.schema';
import { encrypt, decrypt } from '../utils/crypto.util';

@Injectable()
export class VaultService {
  constructor(@InjectModel(Vault.name) private vaultModel: Model<Vault>) { }

  async createEntry(userId: string, category: string, title: string, plainText: string) {
    const encrypted = encrypt(plainText);
    const newEntry = new this.vaultModel({
      userId: new Types.ObjectId(userId),
      category,
      title,
      encryptedData: encrypted,
    });
    return newEntry.save();
  }

  async getEntriesByUser(userId: string, category: string) {
    return this.vaultModel.find({ userId: new Types.ObjectId(userId), category }).exec();
  }

  async updateEntry(userId: string, id: string, updateData: any) {
    return this.vaultModel.findOneAndUpdate(
      { _id: id, userId: new Types.ObjectId(userId) },
      updateData,
      { new: true }
    );
  }

  async deleteEntry(userId: string, id: string) {
    return this.vaultModel.findOneAndDelete({
      _id: id,
      userId: new Types.ObjectId(userId)
    });
  }

  async create(createVaultDto: any) {
    const encrypted = encrypt(createVaultDto.password);
    return this.vaultModel.create({
      ...createVaultDto,
      encryptedData: encrypted
    });
  }

  async findOne(id: string) {
    const item = await this.vaultModel.findById(id).lean();

    if (!item) {
      throw new NotFoundException('Entry not found');
    }

    return {
      ...item,
      decryptedPassword: decrypt(item.encryptedData)
    };
  }
}