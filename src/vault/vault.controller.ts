import { Controller, Post, Get, Body, UseGuards, Request, Query } from '@nestjs/common';
import { VaultService } from './vault.service';
import { AuthGuard } from '@nestjs/passport';
import { Patch, Delete, Param } from '@nestjs/common';

@Controller('vault')
export class VaultController {
  constructor(private vaultService: VaultService) { }

  @UseGuards(AuthGuard('jwt'))
  @Post()
  async addEntry(@Request() req, @Body() body: any) {
    const { category, title, encryptedData } = body;
    return this.vaultService.createEntry(req.user.userId, category, title, encryptedData);
  }

  @UseGuards(AuthGuard('jwt'))
  @Get()
  async getEntries(@Request() req, @Query('category') category: string) {
    return this.vaultService.getEntriesByUser(req.user.userId, category);
  }

  @UseGuards(AuthGuard('jwt'))
  @Patch(':id')
  async update(@Request() req, @Param('id') id: string, @Body() body: any) {
    return this.vaultService.updateEntry(req.user.userId, id, body);
  }

  @UseGuards(AuthGuard('jwt'))
  @Delete(':id')
  async remove(@Request() req, @Param('id') id: string) {
    return this.vaultService.deleteEntry(req.user.userId, id);
  }
}