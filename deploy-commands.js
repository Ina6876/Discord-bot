const { REST, Routes } = require('discord.js');

require("dotenv").config();
const path = require("node:path");
const fs = require('node:fs');

const commands = [];

const FolderPath = path.join(__dirname, 'commands');
const CommandFoldersList = fs.readdirSync(FolderPath);
for (const folder of CommandFoldersList) {
    const CommandFolderPath = path.join(FolderPath, folder);
    const CommandsList = fs.readdirSync(CommandFolderPath).filter(function (file) { return file.endsWith(".js"); });
    for (const commandFile of CommandsList) {
        const commandFilePath = path.join(CommandFolderPath, commandFile);
        const command = require(commandFilePath);
        if ('data' in command && 'execute' in command) {
            commands.push(command.data.toJSON());
        }
        else {
            console.log(`[Warning] File at ${commandFilePath} is missing 'data' or 'execute'`);
        }
    }
}

const rest = new REST();
rest.setToken(process.env.discord_token);

async function deploy() {
    try {
        console.log(`Starting to refresh ${commands.length} commands`);
        //if you want the commands to work in all servers remove the guildID parameter and write applicationCommands
        const data = await rest.put(Routes.applicationGuildCommands(process.env.discord_clientID, process.env.discord_guildID), { body: commands });
        console.log(`Succesfully reloaded ${data.length} commands`);
    }
    catch (error) {
        console.error(error);
    }
}

deploy();