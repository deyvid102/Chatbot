const { Client, Buttons, List, MessageMedia } = require('whatsapp-web.js');
const qrcode = require('qrcode-terminal');
const fs = require('fs');

const client = new Client();

client.on('qr', qr => {
    qrcode.generate(qr, { small: true });
});

client.on('ready', () => {
    console.log('Tudo certo! WhatsApp conectado.');
});

client.initialize();

const delay = ms => new Promise(res => setTimeout(res, ms));

client.on('message', async msg => {

    if (msg.body.match(/(folhapeteste)/i) && msg.from.endsWith('@c.us')) {
        const chat = await msg.getChat();
        await delay(3000);
        const contact = await msg.getContact();
        const name = contact.pushname;
        await client.sendMessage(msg.from, 'Olá! ' + name.split(" ")[0] + ', sou o assistente virtual da empresa Folha de Pernambuco. Como posso ajudá-lo hoje? Por favor, digite uma das opções abaixo:\n\n1 - Solicitar Contracheque');
    }

    if (msg.body !== null && msg.body === '1' && msg.from.endsWith('@c.us')) {
        const chat = await msg.getChat();

        await delay(3000);
        await client.sendMessage(msg.from, 'Enviando seu contracheque...');

        const pdfLink = 'http://192.168.3.89:8091/scriptcase/tmp/sc_pdf_e80667afb2105cf0a6d34b94f16f1cb3_grid_produtos.pdf';

        // Envia o link como mensagem de texto
        await client.sendMessage(msg.from, `Aqui está seu contracheque:`);
        await client.sendMessage(msg.from, pdfLink);

        await delay(1000);
        await client.sendMessage(msg.from, 'Se precisar de mais alguma coisa, estou à disposição.');
    }

});