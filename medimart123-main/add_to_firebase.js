import fs from 'node:fs/promises';
import axios from 'axios';

async function uploadToFirebase() {
    try {
        const data = await fs.readFile('./backend/data/available-meals.json', 'utf-8');
        const meals = JSON.parse(data);

        const response = await axios.put('https://medimartweb-default-rtdb.firebaseio.com/meals.json', meals);

        if (response.status !== 200) {
            throw new Error(`Failed to upload to Firebase: ${response.statusText}`);
        }

        const result = response.data;
        console.log('Successfully added data to Firebase Realtime Database.');
    } catch (error) {
        console.error('Error adding to Firebase:', error);
    }
}

uploadToFirebase();
