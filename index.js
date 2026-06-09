const { Client, GatewayIntentBits } = require('discord.js');
const http = require('http');

// Render ko active rakhne ke liye chota sa dummy web server
http.createServer((req, res) => {
    res.write("NEXUS Bot is Alive!");
    res.end();
}).listen(process.env.PORT || 3000);

const client = new Client({
    intents: [
        GatewayIntentBits.Guilds,
        GatewayIntentBits.GuildMessages,
        GatewayIntentBits.MessageContent,
        GatewayIntentBits.GuildMembers
    ]
});

client.once('ready', () => {
    console.log(`Boom! ${client.user.tag} ab online hai! 🎉`);
});

client.on('messageCreate', message => {
    if (message.author.bot) return;

    if (message.content === '!ping') {
        message.reply('Pong! 🏓');
    }

    if (message.content === '!serverinfo') {
        message.reply(`**Server Name:** ${message.guild.name}\n**Total Members:** ${message.guild.memberCount}`);
    }
});

client.login(process.env.DISCORD_TOKEN);
