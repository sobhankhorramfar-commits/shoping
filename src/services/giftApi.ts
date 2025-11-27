// Gift Purchase Flow API Service

export interface GiftMessage {
  text: string;
  fontStyle: "handwritten" | "elegant" | "modern" | "classic";
}

export interface GiftOptions {
  enabled: boolean;
  style: "classic" | "luxury" | "minimal";
  message: GiftMessage;
  includeReceipt: boolean;
  price: number;
}

export interface GiftData {
  orderId: string;
  gift: GiftOptions;
}

// Gift wrapping styles
export const GIFT_STYLES = [
  {
    id: "classic",
    label: "کلاسیک",
    description: "بسته‌بندی کلاسیک و زیبا",
    price: 50000,
    image: "https://via.placeholder.com/200x150?text=Classic+Wrap",
    colors: ["#D4A574", "#8B6F47"],
  },
  {
    id: "luxury",
    label: "لوکس مخملی",
    description: "بسته‌بندی لوکس با مخمل",
    price: 100000,
    image: "https://via.placeholder.com/200x150?text=Luxury+Wrap",
    colors: ["#8B3A62", "#D4A574"],
  },
  {
    id: "minimal",
    label: "مینیمال",
    description: "بسته‌بندی ساده و شیک",
    price: 30000,
    image: "https://via.placeholder.com/200x150?text=Minimal+Wrap",
    colors: ["#F5F5F5", "#333333"],
  },
];

// Font presets for messages
export const FONT_PRESETS = [
  {
    id: "handwritten",
    label: "دستنویس",
    fontFamily: "'Brush Script MT', cursive",
    fontSize: 18,
  },
  {
    id: "elegant",
    label: "الگان",
    fontFamily: "'Georgia', serif",
    fontSize: 16,
  },
  {
    id: "modern",
    label: "مدرن",
    fontFamily: "'Arial', sans-serif",
    fontSize: 14,
  },
  {
    id: "classic",
    label: "کلاسیک",
    fontFamily: "'Times New Roman', serif",
    fontSize: 15,
  },
];

// Update cart with gift options
export const updateCartGift = async (
  cartId: string,
  giftOptions: GiftOptions
): Promise<{ success: boolean; updatedCart: any }> => {
  await new Promise((resolve) => setTimeout(resolve, 300));

  return {
    success: true,
    updatedCart: {
      id: cartId,
      gift: giftOptions,
      totalPrice: 1000000 + giftOptions.price, // Mock total
    },
  };
};

// Generate printable card HTML
export const generatePrintableCard = (
  message: GiftMessage,
  recipientName?: string,
  senderName?: string
): string => {
  const fontPreset = FONT_PRESETS.find((f) => f.id === message.fontStyle) || FONT_PRESETS[0];

  return `
    <!DOCTYPE html>
    <html dir="rtl" lang="fa">
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>کارت هدیه</title>
      <style>
        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
        }
        
        body {
          font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
          background: #f5f5f5;
          padding: 20px;
        }
        
        .card-container {
          width: 100%;
          max-width: 600px;
          margin: 0 auto;
          background: white;
          border-radius: 12px;
          box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
          overflow: hidden;
        }
        
        .card-header {
          background: linear-gradient(135deg, hsl(var(--rose-gold-mist)) 0%, hsl(var(--champagne-blush)) 100%);
          padding: 40px 30px;
          text-align: center;
          color: white;
        }
        
        .card-header h1 {
          font-size: 32px;
          font-weight: 300;
          letter-spacing: 2px;
          margin-bottom: 10px;
        }
        
        .card-header p {
          font-size: 14px;
          opacity: 0.9;
        }
        
        .card-body {
          padding: 40px 30px;
          text-align: center;
        }
        
        .recipient {
          margin-bottom: 30px;
          font-size: 18px;
          color: #333;
        }
        
        .recipient strong {
          color: hsl(var(--rose-gold-mist));
        }
        
        .message {
          font-family: ${fontPreset.fontFamily};
          font-size: ${fontPreset.fontSize}px;
          line-height: 1.8;
          color: #555;
          margin: 30px 0;
          padding: 20px;
          border-top: 2px solid #ddd;
          border-bottom: 2px solid #ddd;
          min-height: 100px;
          display: flex;
          align-items: center;
          justify-content: center;
          white-space: pre-wrap;
          word-wrap: break-word;
        }
        
        .sender {
          margin-top: 30px;
          font-size: 14px;
          color: #999;
        }
        
        .sender strong {
          color: #333;
          display: block;
          margin-top: 10px;
        }
        
        .card-footer {
          background: #f9f9f9;
          padding: 20px 30px;
          text-align: center;
          font-size: 12px;
          color: #999;
          border-top: 1px solid #eee;
        }
        
        .decorative {
          text-align: center;
          font-size: 24px;
          margin: 20px 0;
          opacity: 0.5;
        }
        
        @media print {
          body {
            background: white;
            padding: 0;
          }
          
          .card-container {
            box-shadow: none;
            border-radius: 0;
            max-width: 100%;
          }
        }
      </style>
    </head>
    <body>
      <div class="card-container">
        <div class="card-header">
          <h1>✨ هدیهٔ خاص ✨</h1>
          <p>برای کسی که دوستش داری</p>
        </div>
        
        <div class="card-body">
          ${recipientName ? `<div class="recipient">برای: <strong>${recipientName}</strong></div>` : ""}
          
          <div class="decorative">💝</div>
          
          <div class="message">${message.text}</div>
          
          <div class="decorative">✨</div>
          
          ${senderName ? `<div class="sender">از طرف:<strong>${senderName}</strong></div>` : ""}
        </div>
        
        <div class="card-footer">
          <p>این کارت هدیه با محبت و دقت برای شما تهیه شده است</p>
        </div>
      </div>
    </body>
    </html>
  `;
};

// Print card
export const printGiftCard = (
  message: GiftMessage,
  recipientName?: string,
  senderName?: string
) => {
  const html = generatePrintableCard(message, recipientName, senderName);
  const printWindow = window.open("", "", "height=600,width=800");
  if (printWindow) {
    printWindow.document.write(html);
    printWindow.document.close();
    printWindow.print();
  }
};

// Download card as image
export const downloadGiftCard = async (
  message: GiftMessage,
  recipientName?: string,
  senderName?: string
) => {
  // In production, use html2canvas or similar
  const html = generatePrintableCard(message, recipientName, senderName);
  const blob = new Blob([html], { type: "text/html" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `gift-card-${Date.now()}.html`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
};
