const sortAlphabetically = false;
if(!sortAlphabetically){
  console.log("concatinating the values in the same order they are listed in reference")
}else{
  console.log("concatinating the values in alphabetical order")
}

async function compareSHA256(paymentData, incomingApiKey) {
  paymentData['api_key'] = incomingApiKey;
  
  //same order as in api reference
  const keys = [
    "uuid",
    "shop_uuid",
    "api_key",
    "reference",
    "price_blockchain",
    "price_currency",
    "price",
    "status"
  ];
  
  //some keys are null
  const fieldsToConcat = keys.map(key => paymentData[key] || "");

  const concatenatedString = fieldsToConcat.join("");
  const sortedConcatenatedString = fieldsToConcat.sort().join("");
  const stringToEncode = sortAlphabetically ? sortedConcatenatedString : concatenatedString;
  const encoder = new TextEncoder();
  const data = encoder.encode(stringToEncode);
  const hashBuffer = await crypto.subtle.digest("SHA-256", data);
  const hashArray = Array.from(new Uint8Array(hashBuffer));
  const hashHex = hashArray.map(b => b.toString(16).padStart(2, "0")).join("");

  if (paymentData.signature === hashHex) {
    console.log(`Signature of status [${paymentData.status}] matched.`);
    
  }

  console.log(paymentData.status.toUpperCase())
  console.log("      SHA-256 Hash:", hashHex);
  console.log('callback signature:', paymentData.signature)
  console.log(stringToEncode)
  console.log("")
  return hashHex;
}

const createdPaymentData ={
  "type": "incoming_payment",
  "uuid": "b4c8d9f6-a5cb-11f0-861e-be337fc2f577",
  "shop_uuid": "6b203b4c-a60a-11ef-883f-be337fc2f577",
  "shop": "Northern Store",
  "reference": null,
  "price_blockchain": "Ethereum",
  "price_currency": "ETH",
  "price": "0.000000000000000002",
  "fee": "0.000000000000000000",
  "price_fee": null,
  "status": "created",
  "from_wallet": null,
  "payment_blockchain": "",
  "payment_currency": "",
  "payment_amount": "",
  "payment_amount_real": "0",
  "payment_exchange_rate": null,
  "price_amount_real": null,
  "address": "",
  "tx": "",
  "userfields": "[]",
  "prefilled": "[]",
  "success_url": "",
  "fail_url": "",
  "date_created": "2025-10-10 11:24:37",
  "date_payed": null,
  "date_expired": null,
  "signature": "ef4655fdb95f8ff2fcea9997f7337c64ef2489498272fe7e382dca11c6dc07f0"
}

const pendingPaymentData = {
  "type": "incoming_payment",
  "uuid": "b4c8d9f6-a5cb-11f0-861e-be337fc2f577",
  "shop_uuid": "6b203b4c-a60a-11ef-883f-be337fc2f577",
  "shop": "Northern Store",
  "reference": null,
  "price_blockchain": "Ethereum",
  "price_currency": "ETH",
  "price": "0.000000000000000002",
  "fee": "0.000000000000000000",
  "price_fee": null,
  "status": "pending",
  "from_wallet": null,
  "payment_blockchain": "Ethereum",
  "payment_currency": "ETH",
  "payment_amount": "0.000000000000000002",
  "payment_amount_real": "0",
  "payment_exchange_rate": null,
  "price_amount_real": null,
  "address": "0xd0dad39DDb6Bd08991d273Be99c1Eb1E85Aae84A",
  "tx": "",
  "userfields": "[]",
  "prefilled": "[]",
  "success_url": "",
  "fail_url": "",
  "date_created": "2025-10-10 11:24:37",
  "date_payed": null,
  "date_expired": "2025-10-10 11:45:41",
  "signature": "c6b4c0ef8793364c0c9d3ed43af01bd39f19f88011ad3c9e86784d9e8b7121b2"
}

const completedPaymentData = {
  "type": "incoming_payment",
  "uuid": "b4c8d9f6-a5cb-11f0-861e-be337fc2f577",
  "shop_uuid": "6b203b4c-a60a-11ef-883f-be337fc2f577",
  "shop": "Northern Store",
  "reference": null,
  "price_blockchain": "Ethereum",
  "price_currency": "ETH",
  "price": "0.000000000000000002",
  "fee": "0.000000000000000000",
  "price_fee": "0.000000000000000000",
  "status": "completed",
  "from_wallet": "0x3d6071b26cbeb34c2157c69f3cb7860530eca132",
  "payment_blockchain": "Ethereum",
  "payment_currency": "ETH",
  "payment_amount": "0.000000000000000002",
  "payment_amount_real": "0.000000000000000002",
  "payment_exchange_rate": 1,
  "price_amount_real": "0.000000000000000002",
  "address": "0xd0dad39DDb6Bd08991d273Be99c1Eb1E85Aae84A",
  "tx": "0x86e477721c80e7d8a66862486a8f7aa0c0d9cd229e0f6c046336d0d33e166263",
  "userfields": "[]",
  "prefilled": "[]",
  "success_url": "",
  "fail_url": "",
  "date_created": "2025-10-10 11:24:37",
  "date_payed": "2025-10-10 11:29:08",
  "date_expired": "2025-10-10 11:29:08",
  "signature": "ab407d88e21f1ef7d1ccab294bc14f6443a7a2f3fca5cba0318db6ae2072dec5"
}



const incomingApiKey = "ahUlVmdws8bIdtZjp9BtYhDdrGuaCRFn6uBDjLOe7ptvtLCO0xdCVNUJfih063Kj";

// compareSHA256(createdPaymentData, incomingApiKey);

// compareSHA256(pendingPaymentData, incomingApiKey);

// compareSHA256(completedPaymentData, incomingApiKey);

const flushee_payment = {
  "address": "",
  "date_created": "2025-10-15 07:59:33",
  "date_expired": null,
  "date_payed": null,
  "fail_url": "",
  "fee": "0.000000000000000000",
  "from_wallet": null,
  "payment_amount": "",
  "payment_amount_real": "0",
  "payment_blockchain": "",
  "payment_currency": "",
  "payment_exchange_rate": null,
  "prefilled": "[]",
  "price": "49.990000000000000000",
  "price_amount_real": null,
  "price_blockchain": "Tron",
  "price_currency": "USDT",
  "price_fee": null,
  "reference": "LGIBDJZIWUI1",
  "shop": "Gemy.games",
  "shop_uuid": "a02da416-5501-4bd9-a97e-1102de2bca3f",
  "signature": "d9fb2c3e7788dfb93d935aa00ebf2908a2f60985f941925171b386eb08b1dcfd",
  "status": "created",
  "success_url": "",
  "tx": "",
  "type": "incoming_payment",
  "userfields": "[]",
  "uuid": "e29e6989-a99c-11f0-861e-be337fc2f577"
}

const flushee_api_key = "AEQNf0LTKQRrnuIM4syVrjyjLqerUd8dHazEDCRKX8URGhNx8R0P4FD7Jpv6Ku8L"

compareSHA256(flushee_payment, flushee_api_key);
