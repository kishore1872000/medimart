import fs from 'node:fs/promises';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';
import dotenv from 'dotenv';
import bodyParser from 'body-parser';
import express from 'express';

// Load environment variables from the root .env
const __dirname = dirname(fileURLToPath(import.meta.url));
dotenv.config({ path: join(__dirname, '../.env') });
import Stripe from 'stripe';
import multer from 'multer';
import { v2 as cloudinary } from 'cloudinary';
import twilio from 'twilio';

// Configure Cloudinary
cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

// Configure Twilio (Actual credentials should be in .env)
const twilioSid = process.env.TWILIO_ACCOUNT_SID || 'ACXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX';
const twilioAuthToken = process.env.TWILIO_AUTH_TOKEN || 'your_auth_token';
const twilioClient = twilio(twilioSid, twilioAuthToken);

// Use memory storage - no local disk writes
const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 2 * 1024 * 1024 }, // 2 MB limit
});

// Helper: upload buffer to Cloudinary
const uploadToCloudinary = (buffer, mimetype) =>
  new Promise((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream(
      { folder: 'medimart', resource_type: 'image' },
      (error, result) => {
        if (error) {
          console.error('Cloudinary stream error:', error);
          reject(error);
        }
        else resolve(result);
      }
    );
    stream.end(buffer);
  });

const app = express();
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

app.use(bodyParser.json());

app.use((req, res, next) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');
  next();
});

app.use(express.static('public'));

app.get('/meals', async (req, res) => {
  try {
    const response = await fetch('https://medimartv1-default-rtdb.firebaseio.com/meals.json');
    if (!response.ok) throw new Error('Failed to fetch from Firebase');
    const meals = await response.json();
    res.json(meals || []);
  } catch (error) {
    console.error('Error fetching meals:', error);
    res.status(500).json({ message: 'Error fetching products' });
  }
});

app.post('/upload', upload.single('image'), async (req, res) => {
  if (!req.file) {
    return res.status(400).json({ message: 'No file uploaded or file too large' });
  }
  try {
    const result = await uploadToCloudinary(req.file.buffer, req.file.mimetype);
    res.status(200).json({ imageUrl: result.secure_url });
  } catch (error) {
    console.error('Cloudinary upload error details:', error);
    res.status(500).json({ message: 'Image upload to Cloudinary failed', error: error.message });
  }
});

app.post('/orders', async (req, res) => {
  const orderData = req.body.order;

  if (orderData === null || orderData.items === null || orderData.items.length === 0) {
    return res
      .status(400)
      .json({ message: 'Missing data.' });
  }

  if (
    orderData.customer.email === null ||
    !orderData.customer.email.includes('@') ||
    orderData.customer.name === null ||
    orderData.customer.name.trim() === '' ||
    orderData.customer.street === null ||
    orderData.customer.street.trim() === '' ||
    orderData.customer['postal-code'] === null ||
    orderData.customer['postal-code'].trim() === '' ||
    orderData.customer.city === null ||
    orderData.customer.city.trim() === ''
  ) {
    return res.status(400).json({
      message:
        'Missing data: Email, name, street, postal code or city is missing.',
    });
  }

  const newOrder = {
    ...orderData,
    id: (Math.random() * 1000).toString(),
  };

  try {
    let allOrders = [];
    try {
      const orders = await fs.readFile('./data/orders.json', 'utf8');
      if (orders.trim()) {
        allOrders = JSON.parse(orders);
      }
    } catch (readError) {
      console.log('orders.json not found or empty, starting new list.');
    }

    allOrders.push(newOrder);
    await fs.writeFile('./data/orders.json', JSON.stringify(allOrders, null, 2));

    res.status(201).json({ message: 'Order created!', orderId: newOrder.id });
  } catch (error) {
    console.error('Error processing order:', error);
    res.status(500).json({ message: 'Failed to process order.', error: error.message });
  }
});

app.post('/create-payment-intent', async (req, res) => {
  try {
    const { amount } = req.body;

    // Convert to smallest currency unit (cents/paise)
    const paymentIntent = await stripe.paymentIntents.create({
      amount: Math.round(amount * 100),
      currency: "usd",
    });

    res.json({
      clientSecret: paymentIntent.client_secret,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});
app.use(async (req, res) => {
  if (req.method === 'OPTIONS') {
    return res.sendStatus(200);
  }

  if (req.method === 'POST' && req.path === '/api/call') {
    const { to, from, sid, token } = req.body;
    try {
      const client = twilio(
        sid || process.env.TWILIO_ACCOUNT_SID,
        token || process.env.TWILIO_AUTH_TOKEN
      );

      const call = await client.calls.create({
        url: 'http://demo.twilio.com/docs/voice.xml',
        to: to || '+918056156463',
        from: from || '+12319948049'
      });
      return res.json({ success: true, callSid: call.sid });
    } catch (error) {
      console.error('Twilio Error:', error);
      return res.status(500).json({ error: error.message });
    }
  }

  res.status(404).json({ message: 'Not found' });
});

app.listen(5000);
