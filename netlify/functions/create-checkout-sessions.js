const stripe = require('stripe')(process.env.STRIPE_SECRET_KEY);

exports.handler = async (event) => {
  if (event.httpMethod !== 'POST') {
    return { statusCode: 405, body: 'Method Not Allowed' };
  }

  try {
    const { plan } = JSON.parse(event.body); // "monthly" or "yearly"

    const priceId = plan === 'yearly' 
      ? 'price_1SbVWSB3jiESnUqLnMvHcCOf' // $29.99 yearly
      : 'price_1SbVRfB3jiESnUqLwMHywHAu'; // $4.99 monthly

    const session = await stripe.checkout.sessions.create({
      payment_method_types: ['card'],
      line_items: [{ price: priceId, quantity: 1 }],
      mode: 'subscription',
      success_url: 'https://vibemeals.netlify.app/success',
      cancel_url: 'https://vibemeals.netlify.app/cancel',
    });

    return { statusCode: 200, body: JSON.stringify({ url: session.url }) };
  } catch (error) {
    return { statusCode: 500, body: JSON.stringify({ error: error.message }) };
  }
};