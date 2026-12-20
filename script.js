// Bhashi's Cake Zone
// WhatsApp Cake Ordering System

function orderCake(cakeName) {

    // Business WhatsApp Number
    const phoneNumber = "94769174412";

    // Cake Emoji
    const cakeEmoji = "\u{1F382}";

    // Order Message
    const message = `Hello Bhashi's Cake Zone! ${cakeEmoji}

I'm interested in ordering a ${cakeName}.

Could you please share the following details?

- Price
- Available sizes
- Flavours
- Delivery options

Thank you!`;

    // Create WhatsApp Link
    const whatsappURL = `https://api.whatsapp.com/send?phone=${phoneNumber}&text=${encodeURIComponent(message)}`;

    // Open WhatsApp
    window.open(whatsappURL, "_blank");
}