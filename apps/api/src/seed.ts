import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
    const products = [
        {
            name: 'Aero Pulse X',
            description: 'High-fidelity noise-cancelling headphones.',
            price: 299,
            image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=1000&auto=format&fit=crop',
            category: 'Audio',
            stock: 50,
        },
        {
            name: 'Lumina Watch',
            description: 'The next generation of smartwatches.',
            price: 199,
            image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=1000&auto=format&fit=crop',
            category: 'Wearables',
            stock: 100,
        },
        {
            name: 'Zenith Pods',
            description: 'True wireless earbuds with immersive sound.',
            price: 149,
            image: 'https://images.unsplash.com/photo-1572569511254-2c35804860cc?q=80&w=1000&auto=format&fit=crop',
            category: 'Audio',
            stock: 200,
        },
        {
            name: 'Nova Camera',
            description: 'Capture every moment with stunning clarity.',
            price: 899,
            image: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?q=80&w=1000&auto=format&fit=crop',
            category: 'Photography',
            stock: 20,
        },
    ];

    for (const product of products) {
        await prisma.product.create({ data: product });
    }

    console.log('✅ Seeded products');
}

main()
    .catch((e) => {
        console.error(e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });
