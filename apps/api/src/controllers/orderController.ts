import { Request, Response } from 'express';
import prisma from '../utils/prisma';
import logger from '../utils/logger';

interface AuthRequest extends Request {
    user?: any;
}

export const createOrder = async (req: AuthRequest, res: Response) => {
    const { items, total } = req.body;
    const userId = req.user.id;

    try {
        const order = await prisma.order.create({
            data: {
                userId,
                total,
                items: {
                    create: items.map((item: any) => ({
                        productId: item.productId,
                        quantity: item.quantity,
                        price: item.price,
                    })),
                },
            },
            include: { items: true },
        });
        res.status(201).json(order);
    } catch (error) {
        logger.error('Error creating order:', error);
        res.status(500).json({ message: 'Internal server error' });
    }
};

export const getMyOrders = async (req: AuthRequest, res: Response) => {
    const userId = req.user.id;
    try {
        const orders = await prisma.order.findMany({
            where: { userId },
            include: { items: { include: { product: true } } },
        });
        res.json(orders);
    } catch (error) {
        logger.error('Error fetching orders:', error);
        res.status(500).json({ message: 'Internal server error' });
    }
};
