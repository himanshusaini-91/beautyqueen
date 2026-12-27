import {
  Body,
  Controller,
  Delete,
  Get,
  Headers,
  Param,
  Patch,
  Post,
} from '@nestjs/common';
import { CartService } from './cart.service';
import { AddCartItemDto, UpdateCartItemDto } from './dto/cart.dto';

function resolveSessionId(headerValue?: string): string {
  const cleaned = (headerValue || '').trim();
  return cleaned.length > 0 ? cleaned.slice(0, 128) : 'default-session';
}

@Controller('cart')
export class CartController {
  constructor(private readonly cartService: CartService) {}

  @Get()
  getCart(@Headers('x-session-id') sessionId?: string) {
    return this.cartService.getCart(resolveSessionId(sessionId));
  }

  @Post('items')
  addItem(
    @Headers('x-session-id') sessionId: string | undefined,
    @Body() dto: AddCartItemDto,
  ) {
    return this.cartService.addItem(
      resolveSessionId(sessionId),
      dto.productId,
      dto.quantity ?? 1,
    );
  }

  @Patch('items/:productId')
  updateQuantity(
    @Headers('x-session-id') sessionId: string | undefined,
    @Param('productId') productId: string,
    @Body() dto: UpdateCartItemDto,
  ) {
    return this.cartService.updateItemQuantity(
      resolveSessionId(sessionId),
      productId,
      dto.quantity,
    );
  }

  @Delete('items/:productId')
  removeItem(
    @Headers('x-session-id') sessionId: string | undefined,
    @Param('productId') productId: string,
  ) {
    return this.cartService.removeItem(resolveSessionId(sessionId), productId);
  }

  @Delete()
  clearCart(@Headers('x-session-id') sessionId?: string) {
    return this.cartService.clearCart(resolveSessionId(sessionId));
  }
}
