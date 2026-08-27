
require ("dotenv").config();
const { Client, Collection, MessageFlags, Events, GatewayIntentBits } = require('discord.js');
const path = require('node:path');
const fs = require('node:fs');
const mongoose = require('mongoose');

mongoose.connect('mongodb://127.0.0.1:27017/test')
  .then(() => console.log('Connected!'));
//dont forget to add catch for errors and use async/await for actual operations

const client = new Client({
    intents: [GatewayIntentBits.Guilds, GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent]
});

function Doready(readyclient) {
    console.log(`Bot is ready, logged in as ${readyclient.user.tag}`);
}

client.once(Events.ClientReady, Doready);

client.login(process.env.discord_token);

client.commands = new Collection();

const FolderPaths = path.join(__dirname, "commands");
const listcommandfolders = fs.readdirSync(FolderPaths);

for (let i = 0; i < listcommandfolders.length; i++) {
    const folder = listcommandfolders[i];
    const commandfolderpath = path.join(FolderPaths, folder);
    const listfiles = fs.readdirSync(commandfolderpath);
    const filteredlistfiles = listfiles.filter(function (file) { return file.endsWith('.js'); })
    for (let j = 0; j < filteredlistfiles.length; j++) {
        const file = filteredlistfiles[j];
        const filePath = path.join(commandfolderpath, file);
        const command = require(filePath);
        if ('data' in command && 'execute' in command) {
            client.commands.set(command.data.name, command);
        }
        else { console.log(`[Warning] data or execute is missing from command at ${filePath}`) }
    }
}

client.on(Events.InteractionCreate, async function (interactionobj) {
    if (!interactionobj.isChatInputCommand()) return;
    const Command = interactionobj.client.commands.get(interactionobj.commandName);

    if (!Command) {
        console.error(`Command by name ${interactionobj.commandName} not found`);
        return;
    }
    try {
        await Command.execute(interactionobj);
    }
    catch (error) {
        console.error(error);
        if (interactionobj.replied || interactionobj.deferred) {
            await interactionobj.followUp(
                {
                    content: 'There was an error while executing this command',
                    flags: MessageFlags.Ephemeral,
                });
        }
        else {
            await interactionobj.reply({
                content: 'There was an error while executing this command',
                flags: MessageFlags.Ephemeral,
            });
        }
    }
});