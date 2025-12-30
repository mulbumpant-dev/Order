exports.handler = async (event) => {
  try {
    const data = JSON.parse(event.body);

    const {
      orderId,
      name,
      postcode,
      address,
      plaColor,
      fileName,
      totalCost,
      payerEmail
    } = data;

    const webhook = process.env.DISCORD_WEBHOOK_URL;

    const payload = {
      username: "Mulbum3D Orders",
      embeds: [
        {
          title: "🖨️ New 3D Print Order",
          color: 0xff7a1a,
          fields: [
            { name: "Customer", value: name || "N/A", inline: true },
            { name: "Email", value: payerEmail || "N/A", inline: true },
            { name: "Order ID", value: orderId, inline: false },
            { name: "File", value: fileName, inline: false },
            { name: "PLA Color", value: plaColor, inline: true },
            { name: "Total Cost", value: `£${totalCost}`, inline: true },
            { name: "Postcode", value: postcode, inline: true },
            { name: "Address", value: address, inline: false }
          ],
          footer: { text: "Mulbum3D Order System" },
          timestamp: new Date().toISOString()
        }
      ]
    };

    await fetch(webhook, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });

    return {
      statusCode: 200,
      body: JSON.stringify({ success: true })
    };
  } catch (err) {
    return {
      statusCode: 500,
      body: JSON.stringify({ error: err.message })
    };
  }
};