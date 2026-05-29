const mongoose = require('mongoose');
const Product = require('./models/Product');
require('dotenv').config();

const products = [
  {
    name: 'Smartphone Samsung Galaxy A54',
    description: 'Ecrã Super AMOLED 6.4", câmera 50MP, bateria 5000mAh, 5G.',
    price: 85000,
    category: 'Electrónica',
    image: 'https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=400',
    stock: 15,
    rating: 4.5,
  },
  {
    name: 'Auriculares Bluetooth JBL',
    description: 'Som de alta qualidade, cancelamento de ruído, até 30h de bateria.',
    price: 18500,
    category: 'Electrónica',
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400',
    stock: 30,
    rating: 4.3,
  },
  {
    name: 'Camiseta Casual Premium',
    description: 'Algodão 100% premium, disponível em várias cores, confortável para o dia a dia.',
    price: 3500,
    category: 'Vestuário',
    image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400',
    stock: 50,
    rating: 4.0,
  },
  {
    name: 'Ténis Nike Air Max',
    description: 'Calçado desportivo com amortecimento Air Max, ideal para corrida e uso diário.',
    price: 28000,
    category: 'Desporto',
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400',
    stock: 20,
    rating: 4.7,
  },
  {
    name: 'Sofá 3 Lugares Moderno',
    description: 'Sofá em tecido premium, design moderno, confortável para toda a família.',
    price: 125000,
    category: 'Casa',
    image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=400',
    stock: 5,
    rating: 4.6,
  },
  {
    name: 'Notebook Lenovo IdeaPad',
    description: 'Processador Intel Core i5, 8GB RAM, SSD 256GB, ecrã Full HD 15.6".',
    price: 198000,
    category: 'Electrónica',
    image: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=400',
    stock: 10,
    rating: 4.4,
  },
  {
    name: 'Bola de Futebol Adidas',
    description: 'Bola oficial tamanho 5, costuras reforçadas, para uso em campo e relva.',
    price: 6500,
    category: 'Desporto',
    image: 'https://images.unsplash.com/photo-1575361204480-aadea25e6e68?w=400',
    stock: 40,
    rating: 4.2,
  },
  {
    name: 'Conjunto de Panelas Inox',
    description: 'Kit com 5 panelas em aço inoxidável, tampa de vidro, compatível com fogão a gás.',
    price: 22000,
    category: 'Casa',
    image: 'https://images.unsplash.com/photo-1584990347449-a4d176b2b6b4?w=400',
    stock: 25,
    rating: 4.1,
  },
];

const seedDB = async () => {
  const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/shopcart';

  try {
    await mongoose.connect(MONGO_URI);
    console.log('✅ MongoDB conectado');

    await Product.deleteMany({});
    console.log('🗑️  Produtos anteriores removidos');

    await Product.insertMany(products);
    console.log(`✅ ${products.length} produtos inseridos com sucesso!`);

    mongoose.connection.close();
    console.log('🔌 Conexão encerrada');
  } catch (error) {
    console.error('❌ Erro ao popular o banco:', error);
    process.exit(1);
  }
};

seedDB();
